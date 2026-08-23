const products = [
  {
    id: 1,
    name: "Apple iMac 27, 1TB HDD, Retina 5K",
    brand: "Apple",
    price: 169999,
    originalPrice: 199999,
    discount: "15% OFF",
    rating: 5.0,
    image:
      "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Desktops/Images/311754_0_p4etiv.png",
    isBestSeller: true,
  },
  {
    id: 2,
    name: "Apple iPhone 17 Pro Max, 1TB",
    brand: "Apple",
    price: 129999,
    rating: 4.9,
    discount: "15% OFF",
    image:
      "https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Mobiles/Images/317417_0_7ISiBcc4Y.png",
    isBestSeller: true,
  },
  {
    id: 3,
    name: "Apple iPad Pro 13-Inch M4, 512GB",
    brand: "Apple",
    price: 89999,
    rating: 4.9,
    discount: "35% OFF",
    image:
      "https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Tablets%20and%20iPads/Images/264226_fefcjf.png",
  },
  {
    id: 4,
    name: "PlayStation 5 Console, 1TB",
    brand: "Sony",
    price: 68999,
    rating: 4.8,
    discount: "10% OFF",
    image:
      "https://media.tatacroma.com/Croma%20Assets/Gaming/Gaming%20Consoles/Images/305985_ilpfe3.png",
  },
  {
    id: 5,
    name: "Samsung Galaxy S24 Ultra, 512GB",
    brand: "Samsung",
    price: 119999,
    rating: 4.9,
    discount: "20% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Communication/Mobiles/Images/303838_oqpio4.png?tr=w-640",
  },
  {
    id: 6,
    name: "Dell XPS 15 Laptop",
    brand: "Dell",
    price: 159999,
    rating: 4.7,
    discount: "18% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/323906_0_C_6nktQ0Ou.png?updatedAt=1783418923511&tr=w-400",
  },
  {
    id: 7,
    name: "HP Spectre x360 Convertible Laptop",
    brand: "HP",
    price: 139999,
    rating: 4.6,
    discount: "12% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Computers%20Peripherals/Laptop/Images/323073_0_Q6RTpY3_Y.png?updatedAt=1783326091723&tr=w-640",
  },
  {
    id: 8,
    name: "Microsoft Surface Pro 10, 512GB",
    brand: "Microsoft",
    price: 124999,
    rating: 4.7,
    discount: "10% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Computers%20Peripherals/Tablets%20and%20iPads/Images/265576_0_j24gzw.png?tr=w-400",
  },
  {
    id: 9,
    name: "Google Pixel 11 Pro, 512GB",
    brand: "Google",
    price: 109999,
    rating: 4.8,
    discount: "15% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Communication/Mobiles/Images/325408_0_2BYltgZ7xF.png?updatedAt=1786601010730&tr=w-400",
  },
  {
    id: 10,
    name: "Sony WH-1000XM5 Wireless Headphones",
    brand: "Sony",
    price: 29999,
    rating: 4.9,
    discount: "10% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Entertainment/Headphones%20and%20Earphones/Images/262565_0_cMTz4dVUv.png?updatedAt=1758554204931&tr=w-400",
  },
  {
    id: 11,
    name: "Bose QuietComfort Ultra Headphones",
    brand: "Bose",
    price: 34999,
    rating: 4.8,
    discount: "12% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Communication/Headphones%20And%20Earphones/Images/318914_0_RRCf3BLXCq.png?updatedAt=1758877050712&tr=w-400",
  },
  {
    id: 12,
    name: "Canon EOS R5 Mirrorless Camera",
    brand: "Canon",
    price: 289999,
    rating: 4.9,
    discount: "20% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Imaging/Camera%20and%20Camcorders/Images/259484_ut2ku2.png?tr=w-400",
  },
  {
    id: 13,
    name: "Nikon Z6III 24.5MP Mirrorless Camera",
    brand: "Nikon",
    price: 299999,
    rating: 4.9,
    discount: "18% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Imaging/Camera%20and%20Camcorders/Images/307929_hp5hgk.png?tr=w-400",
  },
  {
    id: 14,
    name: "DJI Mini 4 Pro Drone",
    brand: "DJI",
    price: 99999,
    rating: 4.8,
    discount: "15% OFF",
    image:
      "https://tse3.mm.bing.net/th/id/OIP.gnKNaX73jUIgMTtNYpuKKgHaD5?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    id: 15,
    name: "GoPro Hero 13 Black Action Camera",
    brand: "GoPro",
    price: 44999,
    rating: 4.7,
    discount: "10% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Imaging/Camera%20and%20Camcorders/Images/310812_0_w3j27h.png?tr=w-640",
  },
  {
    id: 16,
    name: "Xbox Series X Console, 1TB",
    brand: "Microsoft",
    price: 54999,
    rating: 4.8,
    discount: "8% OFF",
    image:
      "https://th.bing.com/th/id/OIP._7dgofGVNH0t6X_nMM_9bgHaFI?w=270&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 17,
    name: "Nintendo Switch OLED Model",
    brand: "Nintendo",
    price: 34999,
    rating: 4.7,
    discount: "10% OFF",
    image:
      "https://th.bing.com/th/id/OIP.Y6S0g1bLRmGWt9sm8j7ERwHaEK?w=310&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 18,
    name: "Apple Watch Series 10, Titanium",
    brand: "Apple",
    price: 59999,
    rating: 4.8,
    discount: "12% OFF",
    image:
      "https://th.bing.com/th/id/OIP.P4jQ1C6m0vFGkdaQFc4XCwHaIt?w=155&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
  },
  {
    id: 19,
    name: "Samsung Galaxy Watch 7",
    brand: "Samsung",
    price: 34999,
    rating: 4.7,
    discount: "10% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/GIF/308284_0_BJwbpG5db.gif?updatedAt=1762405015973&tr=w-400",
  },

  {
    id: 20,
    name: "Amazon Kindle Paperwhite",
    price: 19999,
    brand: "Amazon",
    rating: 4.6,
    discount: "15% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Computers%20Peripherals/Computer%20Accessories%20and%20Tablets%20Accessories/Images/193936_sexzl9.png?tr=w-640",
  },
  {
    id: 20,
    name: "Amazon Kindle Paperwhite",
    price: 19999,
    brand: "Amazon",
    rating: 4.6,
    discount: "15% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Computers%20Peripherals/Computer%20Accessories%20and%20Tablets%20Accessories/Images/193936_sexzl9.png?tr=w-640",
  },
  {
    id: 20,
    name: "Amazon Kindle Paperwhite",
    price: 19999,
    brand: "Amazon",
    rating: 4.6,
    discount: "15% OFF",
    image:
      "https://media-ik.croma.com/Croma%20Assets/Computers%20Peripherals/Computer%20Accessories%20and%20Tablets%20Accessories/Images/193936_sexzl9.png?tr=w-640",
  },
];

export default products;
