document.addEventListener('DOMContentLoaded', function () {
	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function (e) {
			e.preventDefault()

			const targetId = this.getAttribute('href')
			if (targetId === '#') return

			const targetElement = document.querySelector(targetId)
			if (targetElement) {
				window.scrollTo({
					top: targetElement.offsetTop - 80,
					behavior: 'smooth',
				})
			}
		})
	})

	document.querySelectorAll('.btn-outline-primary').forEach(button => {
		button.addEventListener('click', function (e) {
			e.preventDefault()
			const cardTitle =
				this.closest('.card').querySelector('.card-title').textContent
			const cardPrice =
				this.closest('.card').querySelector('.price-tag').textContent
			alert(`Товар "${cardTitle}" добавлен в корзину!\nЦена: ${cardPrice}`)
		})
	})

	document.querySelector(
		'footer p:first-of-type'
	).innerHTML = `© ${new Date().getFullYear()} AutoParts Punto. Все права защищены.`
})
