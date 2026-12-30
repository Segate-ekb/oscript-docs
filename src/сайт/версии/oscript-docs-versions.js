/* Версии документации: меню в верхней панели и полоса «это не текущая версия». Какие версии есть,
 * говорит versions.js из корня сайта:
 *   { current: '1.2', versions: [{ name, preview, pages: […] } или { name, preview, url }, …] }
 * У версии с другого сайта вместо страниц — её адрес. Разметку печатает ДокОбликВерсий, здесь она
 * только заполняется. Нет списка — остаётся ссылка на versions.html. */
(() => {
	const place = document.querySelector('.docs-version');
	const data = window.oscriptDocsVersions;
	if (!place || !data) {
		return;
	}
	const { name, page, next, current, preview } = place.dataset;
	const link = place.querySelector('a');
	const root = new URL('.', link.href); // versions.html лежит в корне сайта

	/* Та же страница в другой версии, а если её там нет — главная. */
	function address(version) {
		return version.url || new URL(version.name + '/' + (version.pages.includes(page) ? page : 'index.html'), root);
	}

	const title = (version) => version.name === 'next' ? next : version.name;

	const menu = place.querySelector('template').content.firstElementChild;
	const panel = menu.querySelector('.menu__panel');
	const [own, external, divider] = panel.children;
	panel.replaceChildren(...data.versions.flatMap((version, index) => {
		const row = (version.url ? external : own).cloneNode(true);
		row.href = address(version);
		row.querySelector('.menu__label').textContent = title(version);
		if (!version.url) {
			const marks = [version.name === data.current && current, version.preview && preview].filter(Boolean);
			row.querySelector('.menu__end').textContent = marks.join(', ');
		}
		if (version.name === name) {
			row.setAttribute('aria-current', 'true');
		}
		return version.name === 'next' && index ? [divider, row] : [row];
	}));
	link.replaceWith(menu);

	const note = document.querySelector('.docs-version-note');
	const latest = data.versions.find((version) => version.name === data.current);
	if (note && latest && name !== data.current) {
		const strip = note.content.firstElementChild;
		const target = strip.querySelector('a');
		target.href = address(latest);
		target.textContent = title(latest);
		note.replaceWith(strip);
	}
})();
