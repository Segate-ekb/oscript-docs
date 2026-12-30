/* Поиск движка, вторая половина: поле в верхней панели и выдача под ним. Разметку печатает
 * ДокОблик из компонентов кита, здесь она только заполняется. Выдача открыта, пока фокус внутри
 * поиска, — это правило листа. Стрелки водят фокус по ссылкам, поэтому Enter, скринридер
 * и «открыть в новой вкладке» работают сами. */
(() => {
	const search = document.querySelector('.docs-search');
	if (!search) {
		return;
	}
	const input = search.querySelector('input');
	const results = search.querySelector('.docs-search__results');
	const status = search.querySelector('[role="status"]');
	const list = search.querySelector('ul');
	const sample = search.querySelector('template').content.firstElementChild;
	const root = new URL('../', new URL(search.dataset.index, location.href)); // индекс лежит в assets
	const limit = 20;

	/* Индекс — скрипт, а не JSON: fetch не читает файлы сайта, открытого с диска. Загружается один
	 * раз, когда человек пришёл в поле. */
	function load() {
		const script = document.createElement('script');
		script.src = search.dataset.index;
		script.onload = show;
		document.head.append(script);
	}
	if (document.activeElement === input) {
		load(); // пришёл раньше, чем скрипт
	} else {
		input.addEventListener('focus', load, { once: true });
	}

	input.addEventListener('input', show);

	function show() {
		const index = window.oscriptDocsIndex;
		const words = oscriptDocsWords(input.value);
		const found = index ? oscriptDocsFind(index, input.value) : [];
		results.hidden = !index || words.length === 0;
		status.textContent = found.length ? search.dataset.found + ' ' + found.length : search.dataset.none;
		list.replaceChildren(...found.slice(0, limit).map((item) => row(item, words)));
		results.scrollTop = 0;
	}

	function row(item, words) {
		const node = sample.cloneNode(true);
		const part = (name) => node.querySelector('.list-item__' + name);
		node.querySelector('a').href = new URL(item.address, root);
		part('headline').textContent = item.title;
		part('overline').textContent = item.trail;
		part('supporting').replaceChildren(...excerpt(item.text, words));
		return node;
	}

	/* Кусок текста вокруг первого найденного слова; найденное отмечено. */
	function excerpt(text, words) {
		const plain = oscriptDocsPlain(text);
		const matches = words.flatMap((word) => [...plain.matchAll(word)]).sort((a, b) => a.index - b.index);
		const near = matches.length ? matches[0].index : 0;
		const start = near < 50 ? 0 : Math.min(text.indexOf(' ', near - 40) + 1 || near, near);
		const end = start + 120;

		const nodes = [start ? '…' : ''];
		let at = start;
		for (const match of matches) {
			if (match.index >= at && match.index < end) {
				const mark = document.createElement('mark');
				mark.textContent = text.substr(match.index, match[0].length);
				nodes.push(text.slice(at, match.index), mark);
				at = match.index + match[0].length;
			}
		}
		nodes.push(text.slice(at, Math.max(at, end)), text.length > end ? '…' : '');
		return nodes;
	}

	search.addEventListener('submit', (event) => {
		event.preventDefault();
		list.querySelector('a')?.click();
	});

	search.addEventListener('keydown', (event) => {
		const links = [...list.querySelectorAll('a')];
		const at = links.indexOf(document.activeElement);
		if (event.key === 'Escape') {
			document.activeElement.blur();
		} else if (event.key === 'ArrowDown') {
			(links[at + 1] || input).focus();
		} else if (event.key === 'ArrowUp') {
			(at < 0 ? links.at(-1) || input : links[at - 1] || input).focus();
		} else {
			return;
		}
		event.preventDefault();
	});

	/* Нажатие мышью не уводит фокус из поля: иначе выдача закрылась бы раньше, чем нажатие кончилось. */
	results.addEventListener('mousedown', (event) => event.preventDefault());
	list.addEventListener('click', () => document.activeElement.blur());

	/* «/» ставит курсор в поле скриптом кита; Ctrl+K и ⌘K — отсюда, в любой раскладке. */
	document.addEventListener('keydown', (event) => {
		if ((event.ctrlKey || event.metaKey) && event.code === 'KeyK') {
			event.preventDefault();
			input.focus();
			input.select();
		}
	});
})();
