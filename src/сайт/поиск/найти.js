/* Поиск движка, первая половина: что и в каком порядке находится. Страницы она не касается,
 * поэтому проверяется отдельно (tests/Поиск_Тесты.os).
 *
 * Индекс — массив страниц: { address, title, path, sections: [{ id, title, text }, …] }. path —
 * место в меню. Первый раздел — начало страницы: id у него нет, а заголовок — её же. */

/* Слова запроса — регулярными выражениями: каждое ищется с начала слова, без учёта регистра и «ё».
 * У длинного русского слова окончание не важно: «кнопка» находит и «кнопки», и «кнопку». */
function oscriptDocsWords(query) {
	return oscriptDocsPlain(query).split(/\s+/)
		.map((word) => word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''))
		.filter(Boolean)
		.map((word) => word.replace(/(?<=[а-я]{4})[аеиоуыэюяьй]{1,2}$/, '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
		.map((word) => new RegExp('(?<![\\p{L}\\p{N}])' + word + '[\\p{L}\\p{N}]*', 'gu'));
}

function oscriptDocsPlain(text) {
	return text.toLowerCase().replace(/ё/g, 'е');
}

/* Разделы, в которых есть все слова запроса, лучшие впереди. Слово в заголовке весомее слова в
 * тексте; название страницы и путь помогают разделу, но сами по себе его не находят: иначе запрос
 * «кнопка» вернул бы все разделы страницы «Кнопка». */
function oscriptDocsFind(index, query) {
	const words = oscriptDocsWords(query);
	const whole = oscriptDocsPlain(query.trim());
	const has = (text, word) => oscriptDocsPlain(text).search(word) >= 0;
	const found = [];

	for (const page of words.length ? index : []) {
		const around = words.map((word) => (has(page.title, word) ? 5 : 0) + (has(page.path, word) ? 2 : 0));
		for (const { id, title, text } of page.sections) {
			const own = words.map((word) => (has(title, word) ? 20 : 0) + (has(text, word) ? 3 : 0));
			const everywhere = words.every((word, i) => own[i] + around[i] > 0);
			if (everywhere && (!id || own.some(Boolean))) {
				found.push({
					address: page.address + (id ? '#' + id : ''),
					trail: [page.path, id && page.title].filter(Boolean).join(' / '),
					title, text,
					score: [...own, ...around].reduce((sum, value) => sum + value)
						+ (oscriptDocsPlain(title) === whole ? 50 : 0),
				});
			}
		}
	}
	return found.sort((a, b) => b.score - a.score);
}
