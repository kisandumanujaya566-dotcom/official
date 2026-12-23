function showTime() {
	const el = document.getElementById('currentTime');
	if (!el) return;
	el.textContent = new Date().toUTCString();
}

showTime();
setInterval(showTime, 1000);