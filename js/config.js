/* ===== Редактируйте здесь: контакты, сорта, цены, фото ===== */
var CONTACT={phone:"+7 (978) 286-96-96",tel:"+79782869696",tg:"Z3nUr",
 location:"Выращиваем рассаду в Крыму, город Старый Крым. Точный адрес и условия получения или доставки уточняйте по телефону.",
 lat:45.029,lon:35.092 /* приблизительно город; замените на координаты хозяйства */};
var VARIETIES=[
  {
    "name": "Кабрилло",
    "slug": "cabrillo",
    "price": 13,
    "color": "#A83F49",
    "text": "Крупные плотные ягоды с насыщенным вкусом. НСД-сорт для тех, кто хочет продлить сезон сбора.",
    "photo": "images/recent/cabrillo-seedling-01.webp",
    "fruitPhoto": "images/recent/cabrillo-berry-01.webp",
    "photos": [
      {
        "src": "images/recent/cabrillo-seedling-01.webp",
        "kind": "seedling",
        "alt": "Рассада Кабрилло — саженец с закрытой корневой системой"
      },
      {
        "src": "images/recent/cabrillo-seedling-02.webp",
        "kind": "seedling",
        "alt": "Рассада Кабрилло в горшке"
      },
      {
        "src": "images/recent/cabrillo-berry-01.webp",
        "kind": "berry",
        "alt": "Ягоды сорта Кабрилло"
      },
      {
        "src": "images/recent/cabrillo-berry-02.webp",
        "kind": "berry",
        "alt": "Куст Кабрилло с ягодами"
      }
    ]
  },
  {
    "name": "Априка",
    "slug": "aprica",
    "price": 10,
    "color": "#BC5A62",
    "text": "Ранний сорт с крупными ягодами правильной формы. Отличный выбор для раннего урожая.",
    "photo": "images/recent/aprica-seedling-01.webp",
    "fruitPhoto": "images/recent/aprica-berry-01.webp",
    "photos": [
      {
        "src": "images/recent/aprica-seedling-01.webp",
        "kind": "seedling",
        "alt": "Рассада сорта Априка с закрытой корневой системой"
      },
      {
        "src": "images/recent/aprica-seedling-02.webp",
        "kind": "seedling",
        "alt": "Рассада Априки в кассетах"
      },
      {
        "src": "images/recent/aprica-berry-01.webp",
        "kind": "berry",
        "alt": "Ягоды Априки в руке"
      },
      {
        "src": "images/recent/aprica-berry-04.webp",
        "kind": "berry",
        "alt": "Ягоды и растение сорта Априка"
      },
      {
        "src": "images/recent/aprica-berry-02.webp",
        "kind": "berry",
        "alt": "Урожай клубники сорта Априка"
      },
      {
        "src": "images/recent/aprica-berry-03.webp",
        "kind": "berry",
        "alt": "Клубника Априка на кусте"
      }
    ]
  },
  {
    "name": "Сирия",
    "slug": "syria",
    "price": 10,
    "color": "#943842",
    "text": "Яркие конические ягоды с плотной мякотью и хорошим вкусом. Средний срок созревания, плоды хорошо переносят перевозку.",
    "photo": "images/recent/syria-seedling-01.webp",
    "fruitPhoto": "images/recent/syria-berry-01.webp",
    "photos": [
      {
        "src": "images/recent/syria-seedling-01.webp",
        "kind": "seedling",
        "alt": "Рассада Сирии — саженец с закрытой корневой системой"
      },
      {
        "src": "images/recent/syria-seedling-02.jpg",
        "kind": "seedling",
        "alt": "Саженец Сирии в кассетах"
      },
      {
        "src": "images/recent/syria-berry-01.webp",
        "kind": "berry",
        "alt": "Ягоды сорта Сирия"
      }
    ]
  },
  {
    "name": "Клери",
    "slug": "clery",
    "price": 10,
    "color": "#B04A4A",
    "text": "Ранний сорт с ровными ярко-красными ягодами и выразительным ароматом. Чтобы начать ягодный сезон пораньше.",
    "photo": "images/recent/clery-seedling-01.webp",
    "fruitPhoto": "images/recent/clery-berry-01.jpg",
    "photos": [
      {
        "src": "images/recent/clery-seedling-01.webp",
        "kind": "seedling",
        "alt": "Рассада Клери — саженец с закрытой корневой системой"
      },
      {
        "src": "images/recent/clery-seedling-02.webp",
        "kind": "seedling",
        "alt": "Посадки клубники Клери в теплице"
      },
      {
        "src": "images/recent/clery-berry-01.jpg",
        "kind": "berry",
        "alt": "Ягоды Клери в руке"
      },
      {
        "src": "images/recent/clery-berry-02.jpg",
        "kind": "berry",
        "alt": "Урожай клубники сорта Клери"
      }
    ]
  }
];
var GALLERY=[
  {
    "title": "Кабрилло — рассада 1",
    "photo": "images/recent/cabrillo-seedling-01.webp"
  },
  {
    "title": "Кабрилло — рассада 2",
    "photo": "images/recent/cabrillo-seedling-02.webp"
  },
  {
    "title": "Априка — рассада 1",
    "photo": "images/recent/aprica-seedling-01.webp"
  },
  {
    "title": "Априка — рассада 2",
    "photo": "images/recent/aprica-seedling-02.webp"
  },
  {
    "title": "Сирия — рассада 1",
    "photo": "images/recent/syria-seedling-01.webp"
  },
  {
    "title": "Сирия — рассада 2",
    "photo": "images/recent/syria-seedling-02.jpg"
  },
  {
    "title": "Клери — рассада 1",
    "photo": "images/recent/clery-seedling-01.webp"
  },
  {
    "title": "Клери — рассада 2",
    "photo": "images/recent/clery-seedling-02.webp"
  },
  {
    "title": "Рассада в кассетах — теплица 1",
    "photo": "images/recent/farm-seedlings-01.jpg"
  },
  {
    "title": "Рассада клубники — теплица 2",
    "photo": "images/recent/farm-seedlings-02.jpg"
  },
  {
    "title": "Саженцы в кассетах — подготовка к посадке",
    "photo": "images/recent/farm-seedlings-03.jpg"
  },
  {
    "title": "Кабрилло — ягоды 1",
    "photo": "images/recent/cabrillo-berry-01.webp"
  },
  {
    "title": "Кабрилло — ягоды 2",
    "photo": "images/recent/cabrillo-berry-02.webp"
  },
  {
    "title": "Априка — ягоды 1",
    "photo": "images/recent/aprica-berry-01.webp"
  },
  {
    "title": "Априка — ягоды 2",
    "photo": "images/recent/aprica-berry-04.webp"
  },
  {
    "title": "Априка — ягоды 3",
    "photo": "images/recent/aprica-berry-02.webp"
  },
  {
    "title": "Априка — ягоды 4",
    "photo": "images/recent/aprica-berry-03.webp"
  },
  {
    "title": "Сирия — ягоды 1",
    "photo": "images/recent/syria-berry-01.webp"
  },
  {
    "title": "Клери — ягоды 1",
    "photo": "images/recent/clery-berry-01.jpg"
  },
  {
    "title": "Клери — ягоды 2",
    "photo": "images/recent/clery-berry-02.jpg"
  }];
/* ========================================================= */
