/* Вкладка обновляет себя сама: раз в секунду спрашивает у dev отпечаток документации и, если он не
 * тот, с которым напечатана страница, загружает её заново. Место прокрутки браузер сохраняет сам.
 * Сервер не отвечает — его перезапускают, ждём. Скрытая вкладка не спрашивает, пока её не покажут. */
(() => {
	const { url, stamp } = document.currentScript.dataset;
	const interval = 1000;

	async function check() {
		try {
			const response = await fetch(url, { cache: 'no-store' });
			if (response.ok && await response.text() !== stamp) {
				location.reload();
				return;
			}
		} catch {
			// сервер остановлен
		}
		wait();
	}

	function wait() {
		if (document.hidden) {
			document.addEventListener('visibilitychange', check, { once: true });
		} else {
			setTimeout(check, interval);
		}
	}

	wait();
})();
