// Массив со всеми блюдами меню.
// keyword - уникальное название на латинице, category - категория,
// count - вес или объём, image - путь к картинке, kind - тип для фильтра
const dishes = [
    {
        keyword: "gazpacho",
        name: "Гаспачо",
        price: 250,
        category: "soup",
        count: "350 г",
        image: "images/menu/soups/gazpacho.jpg",
        kind: "veg"
    },
    {
        keyword: "ramen",
        name: "Рамен с курицей",
        price: 390,
        category: "soup",
        count: "400 г",
        image: "images/menu/soups/ramen.jpg",
        kind: "meat"
    },
    {
        keyword: "tom_yum",
        name: "Том ям с креветками",
        price: 450,
        category: "soup",
        count: "400 г",
        image: "images/menu/soups/tom_yum.jpg",
        kind: "fish"
    },
    {
        keyword: "chicken_soup",
        name: "Куриный суп с лапшой",
        price: 260,
        category: "soup",
        count: "350 г",
        image: "images/menu/soups/chicken_soup.jpg",
        kind: "meat"
    },
    {
        keyword: "mushroom_soup",
        name: "Грибной крем-суп",
        price: 280,
        category: "soup",
        count: "300 г",
        image: "images/menu/soups/mushroom_soup.jpg",
        kind: "veg"
    },
    {
        keyword: "norwegian_soup",
        name: "Норвежский суп с лососем",
        price: 420,
        category: "soup",
        count: "350 г",
        image: "images/menu/soups/norwegian_soup.jpg",
        kind: "fish"
    },
    {
        keyword: "lasagna",
        name: "Лазанья болоньезе",
        price: 410,
        category: "main",
        count: "350 г",
        image: "images/menu/main_course/lasagna.jpg",
        kind: "meat"
    },
    {
        keyword: "pizza",
        name: "Пицца Маргарита",
        price: 450,
        category: "main",
        count: "450 г",
        image: "images/menu/main_course/pizza.jpg",
        kind: "veg"
    },
    {
        keyword: "shrimp_pasta",
        name: "Паста с креветками в сливочном соусе",
        price: 490,
        category: "main",
        count: "320 г",
        image: "images/menu/main_course/shrimp_pasta.jpg",
        kind: "fish"
    },
    {
        keyword: "chicken_cutlets",
        name: "Куриные котлеты с картофельным пюре",
        price: 360,
        category: "main",
        count: "380 г",
        image: "images/menu/main_course/chicken_cutlets.jpg",
        kind: "meat"
    },
    {
        keyword: "fish_cutlet_rice",
        name: "Рыбная котлета с рисом",
        price: 340,
        category: "main",
        count: "300 г",
        image: "images/menu/main_course/fish_cutlet_rice.jpg",
        kind: "fish"
    },
    {
        keyword: "fried_potatoes",
        name: "Жареный картофель с грибами",
        price: 290,
        category: "main",
        count: "300 г",
        image: "images/menu/main_course/fried_potatoes.jpg",
        kind: "veg"
    },
    {
        keyword: "caesar",
        name: "Цезарь с курицей",
        price: 370,
        category: "salad",
        count: "250 г",
        image: "images/menu/salads/caesar.jpg",
        kind: "meat"
    },
    {
        keyword: "tuna_salad",
        name: "Салат с тунцом",
        price: 390,
        category: "salad",
        count: "250 г",
        image: "images/menu/salads/tuna_salad.jpg",
        kind: "fish"
    },
    {
        keyword: "caprese",
        name: "Капрезе",
        price: 350,
        category: "salad",
        count: "230 г",
        image: "images/menu/salads/caprese.jpg",
        kind: "veg"
    },
    {
        keyword: "egg_salad",
        name: "Салат с яйцом и овощами",
        price: 280,
        category: "salad",
        count: "250 г",
        image: "images/menu/salads/egg_salad.jpg",
        kind: "veg"
    },
    {
        keyword: "fries_ketchup",
        name: "Картофель фри с кетчупом",
        price: 190,
        category: "salad",
        count: "200 г",
        image: "images/menu/salads/fries_ketchup.jpg",
        kind: "veg"
    },
    {
        keyword: "fries_sauce",
        name: "Картофель фри с соусом цезарь",
        price: 210,
        category: "salad",
        count: "200 г",
        image: "images/menu/salads/fries_sauce.jpg",
        kind: "veg"
    },
    {
        keyword: "orange_juice",
        name: "Апельсиновый сок",
        price: 180,
        category: "drink",
        count: "300 мл",
        image: "images/menu/drinks/orange_juice.jpg",
        kind: "cold"
    },
    {
        keyword: "apple_juice",
        name: "Яблочный сок",
        price: 150,
        category: "drink",
        count: "300 мл",
        image: "images/menu/drinks/apple_juice.jpg",
        kind: "cold"
    },
    {
        keyword: "carrot_juice",
        name: "Морковный сок",
        price: 150,
        category: "drink",
        count: "300 мл",
        image: "images/menu/drinks/carrot_juice.jpg",
        kind: "cold"
    },
    {
        keyword: "black_tea",
        name: "Чай чёрный",
        price: 90,
        category: "drink",
        count: "400 мл",
        image: "images/menu/drinks/black_tea.jpg",
        kind: "hot"
    },
    {
        keyword: "green_tea",
        name: "Чай зелёный",
        price: 90,
        category: "drink",
        count: "400 мл",
        image: "images/menu/drinks/green_tea.jpg",
        kind: "hot"
    },
    {
        keyword: "cappuccino",
        name: "Капучино",
        price: 160,
        category: "drink",
        count: "250 мл",
        image: "images/menu/drinks/cappuccino.jpg",
        kind: "hot"
    },
    {
        keyword: "baklava",
        name: "Пахлава",
        price: 220,
        category: "dessert",
        count: "120 г",
        image: "images/menu/desserts/baklava.jpg",
        kind: "small"
    },
    {
        keyword: "cheesecake",
        name: "Чизкейк",
        price: 260,
        category: "dessert",
        count: "130 г",
        image: "images/menu/desserts/cheesecake.jpg",
        kind: "small"
    },
    {
        keyword: "chocolate_cheesecake",
        name: "Шоколадный чизкейк",
        price: 280,
        category: "dessert",
        count: "130 г",
        image: "images/menu/desserts/chocolate_cheesecake.jpg",
        kind: "small"
    },
    {
        keyword: "chocolate_cake",
        name: "Шоколадный торт",
        price: 320,
        category: "dessert",
        count: "200 г",
        image: "images/menu/desserts/chocolate_cake.jpg",
        kind: "medium"
    },
    {
        keyword: "donuts_3",
        name: "Пончики (3 штуки)",
        price: 230,
        category: "dessert",
        count: "210 г",
        image: "images/menu/desserts/donuts_3.jpg",
        kind: "medium"
    },
    {
        keyword: "donuts_6",
        name: "Пончики (6 штук)",
        price: 420,
        category: "dessert",
        count: "420 г",
        image: "images/menu/desserts/donuts_6.jpg",
        kind: "large"
    }
];
