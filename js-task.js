const inventory = [
	{ id: 1, name: "Apple", price: 0.50, quantity: 200 },
	{ id: 2, name: "Banana", price: 0.30, quantity: 150 },
	{ id: 3, name: "Cherry", price: 0.90, quantity: 50 }
];


// Отображение названий продуктов
// Получите все продукты и вывести их названия на консоль.
const products = inventory.map(i => i.name);
console.log(`Продукты на складе: ${products.join(' ')}`);


// Обновление инвентаря
// Напишите функцию updateInventory(productId, amount), которая обновляет количество определенного ID товара.
// Сумма может быть положительной (добавление к инвентарю) или отрицательной (вычитание из инвентаря).
// Убедитесь, что функция не позволяет инвентарю опуститься ниже 0.
const updateInventory = (productId, amount) => { // создаём стрелочную функцию с параметрами productId и amount
	const product = inventory.find(i => i.id === productId); // ищем в массиве inventory элемент, у которого id совпадает с productId

	if (product) { // если такой товар найден
		product.quantity = Math.max(0, product.quantity + amount); // обновляем количество: добавляем amount, но не даём уйти ниже 0
	} else { // если товар не найден
		console.log(`Товар с ID ${productId} не найден в инвентаре`); // выводим сообщение об ошибке в консоль
	}
}

updateInventory(3, 250); // вызываем функцию: обновляем товар с ID 3, увеличивая его количество на 250
console.log(inventory); // выводим весь инвентарь в консоль, чтобы увидеть обновлённые данные


// Поиск товаров с низким запасом
// Напишите функцию findLowStock(threshold), которая возвращает массив названий товаров,
// количество которых ниже определенного порога.
// Используйте Object.entries() для работы с идентификатором и данными каждого товара.
// Поиск товаров с низким запасом
function findLowStock(threshold) {
	const products = inventory
		.filter(item => item.quantity < threshold) // фильтруем товары с малым запасом
		.map(item => item.name); // берём только имена

	if (products.length > 0) {
		console.log(`Товары с низким запасом: ${products.join(', ')} (порог: ${threshold})`);
	} else {
		console.log(`Нет товаров ниже установленного порога (${threshold})`);
	}

	return products;
}
findLowStock(5)


// Вычислить общую стоимость запасов
// Напишите функцию totalInventoryValue(), которая вычисляет и возвращает общую стоимость запасов.
// Умножьте цену каждого товара на его количество и сложите эти значения.
function totalInventoryValue() {
	return inventory.reduce((acc, curr) => {
		return acc + (curr.price * curr.quantity);
	}, 0);
}
console.log(totalInventoryValue());
