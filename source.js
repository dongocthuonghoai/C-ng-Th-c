// ===== DỮ LIỆU CÔNG THỨC CHUẨN (ĐẦY ĐỦ 69 MÓN TỪ 11 ẢNH GỐC) =====
const RECIPES = [
  {
    "id": 1,
    "name": "Cà phê đen đá",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "10 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "10 gram",
          "5 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "60ml cà phê (1 cân đôi) + 10gr đường. Trình bày: Ly cà phê + muỗng nhựa đen + ống hút đen phi 6."
  },
  {
    "id": 2,
    "name": "Cà phê đen đá size L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "30 gram",
        "choices": [
          "30 gram",
          "20 gram",
          "40 gram",
          "45 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "15 gram",
        "choices": [
          "25 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "90ml cà phê (1 cân đôi + 1 cân đơn). Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    "id": 3,
    "name": "Cà phê sữa đá",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "30 ml",
        "choices": [
          "40 ml",
          "45 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "60ml cà phê + 30ml sữa đặc. Trình bày: Ly cà phê + muỗng nhựa đen + ống hút đen phi 6."
  },
  {
    "id": 4,
    "name": "Cà phê sữa đá size L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "30 gram",
        "choices": [
          "30 gram",
          "20 gram",
          "40 gram",
          "45 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "45 ml",
        "choices": [
          "45 ml",
          "30 ml",
          "40 ml",
          "60 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "90ml cà phê + 45ml sữa đặc. Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    "id": 5,
    "name": "Cà phê đen - pha phin",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "10 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "10 gram",
          "5 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Ủ 20ml nước sôi (2-3 phút), chiết 100ml nước sôi (~10 phút)."
  },
  {
    "id": 6,
    "name": "Cà phê đen - pha phin size L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "30 gram (1.5 phin)",
        "choices": [
          "30 gram (1.5 phin)",
          "20 gram",
          "30 gram",
          "40 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "15 gram",
        "choices": [
          "25 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "1.5 phin cà phê. Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    "id": 7,
    "name": "Cà phê sữa đá - pha phin",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "20 ml",
        "choices": [
          "15 ml",
          "30 ml",
          "40 ml",
          "20 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Ủ 20ml nước sôi, chiết 100ml nước sôi, khuấy với 20ml sữa đặc."
  },
  {
    "id": 8,
    "name": "Cà phê sữa - pha phin size L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "30 gram (1.5 phin)",
        "choices": [
          "30 gram (1.5 phin)",
          "20 gram",
          "30 gram",
          "40 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "30 ml",
        "choices": [
          "40 ml",
          "45 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "1.5 phin cà phê + 30ml sữa đặc. Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    "id": 9,
    "name": "Bạc xỉu đá",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "7 gram",
        "choices": [
          "7 gram",
          "10 gram",
          "15 gram",
          "20 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "30 ml",
        "choices": [
          "40 ml",
          "45 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Sữa tươi",
        "amount": "30 ml",
        "choices": [
          "20 ml",
          "45 ml",
          "60 ml",
          "30 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "20ml cà phê chiết xuất (1 cân đơn), cho cà phê lên trên mặt đá."
  },
  {
    "id": 10,
    "name": "Bạc xỉu nóng",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "7 gram",
        "choices": [
          "7 gram",
          "10 gram",
          "15 gram",
          "20 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "30 ml",
        "choices": [
          "40 ml",
          "45 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Nước sôi",
        "amount": "150 ml",
        "choices": [
          "220 ml",
          "150 ml",
          "100 ml",
          "120 ml"
        ]
      }
    ],
    "note": "Trình bày: Tách sứ trắng + dĩa tròn + muỗng inox nhỏ."
  },
  {
    "id": 11,
    "name": "Bạc xỉu đá size L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "10 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "10 gram",
          "7 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "45 ml",
        "choices": [
          "45 ml",
          "30 ml",
          "40 ml",
          "60 ml"
        ]
      },
      {
        "item": "Sữa tươi",
        "amount": "45 ml",
        "choices": [
          "60 ml",
          "45 ml",
          "30 ml",
          "40 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "30ml cà phê chiết xuất. Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    "id": 12,
    "name": "Cà phê Espresso nóng",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "10 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "10 gram",
          "5 gram"
        ]
      }
    ],
    "note": "60ml cà phê (1 cân đôi) + đường để riêng trong chén nhỏ."
  },
  {
    "id": 13,
    "name": "Cà phê Espresso đá",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "10 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "10 gram",
          "5 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Mang tách đá riêng hoặc hỏi khách có muốn cho đá vào lắc luôn không."
  },
  {
    "id": 14,
    "name": "Cà phê Espresso đá size L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "30 gram",
        "choices": [
          "30 gram",
          "20 gram",
          "40 gram",
          "45 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "15 gram",
        "choices": [
          "25 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "90ml cà phê (1 cân đôi + 1 cân đơn). Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    "id": 15,
    "name": "Cà phê Americano nóng M",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "10 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "10 gram",
          "5 gram"
        ]
      }
    ],
    "note": "60ml cà phê + 100ml nước sôi + 100ml nước lọc; đường để riêng."
  },
  {
    "id": 16,
    "name": "Cà phê Americano nóng L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "30 gram",
        "choices": [
          "30 gram",
          "20 gram",
          "40 gram",
          "45 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "15 gram",
        "choices": [
          "25 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      }
    ],
    "note": "90ml cà phê + 100ml nước sôi + 100ml nước lọc; đường để riêng."
  },
  {
    "id": 17,
    "name": "Cà phê Americano đá M",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "15 ml",
        "choices": [
          "10 ml",
          "20 ml",
          "25 ml",
          "15 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "60ml cà phê + 120ml nước lọc; đường nước để riêng."
  },
  {
    "id": 18,
    "name": "Cà phê Americano đá L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "30 gram",
        "choices": [
          "30 gram",
          "20 gram",
          "40 gram",
          "45 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "20 ml",
        "choices": [
          "15 ml",
          "25 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "90ml cà phê + 120ml nước lọc; đường nước để riêng."
  },
  {
    "id": 19,
    "name": "Cà phê Latte nóng",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "10 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "10 gram",
          "7 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "10 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "10 gram",
          "5 gram"
        ]
      },
      {
        "item": "Sữa tươi",
        "amount": "180 ml",
        "choices": [
          "270 ml",
          "180 ml",
          "120 ml",
          "150 ml"
        ]
      }
    ],
    "note": "30ml cà phê + 180ml sữa tươi đánh nóng."
  },
  {
    "id": 20,
    "name": "Cà phê Latte nóng size L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "15 gram",
        "choices": [
          "30 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "15 gram",
        "choices": [
          "25 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Sữa tươi",
        "amount": "270 ml",
        "choices": [
          "300 ml",
          "270 ml",
          "180 ml",
          "220 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "45ml cà phê + 270ml sữa tươi. Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    "id": 21,
    "name": "Cà phê Latte đá size L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "15 gram",
        "choices": [
          "30 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "15 gram",
        "choices": [
          "25 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Sữa tươi",
        "amount": "270 ml",
        "choices": [
          "300 ml",
          "270 ml",
          "180 ml",
          "220 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "45ml cà phê + 270ml sữa tươi. Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    "id": 22,
    "name": "Cà phê Latte đá",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "10 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "10 gram",
          "7 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "10 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "10 gram",
          "5 gram"
        ]
      },
      {
        "item": "Sữa tươi",
        "amount": "180 ml",
        "choices": [
          "270 ml",
          "180 ml",
          "120 ml",
          "150 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "30ml cà phê + 180ml sữa tươi. Trình bày: Ly đá xay + ống hút đen phi 6."
  },
  {
    "id": 23,
    "name": "Cà phê muối",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "10 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "10 gram",
          "7 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "30 ml",
        "choices": [
          "40 ml",
          "45 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Kem sữa Rich",
        "amount": "20 ml",
        "choices": [
          "15 ml",
          "30 ml",
          "40 ml",
          "20 ml"
        ]
      },
      {
        "item": "Machiato sản xuất",
        "amount": "50 ml",
        "choices": [
          "60 ml",
          "80 ml",
          "50 ml",
          "40 ml"
        ]
      },
      {
        "item": "Bột cacao",
        "amount": "0,50 gram",
        "choices": [
          "2 gram",
          "5 gram",
          "0,50 gram",
          "1 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Cho 50ml machiato lên trên, rắc bột cacao decor."
  },
  {
    "id": 24,
    "name": "Cà phê muối size L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Cà phê hạt",
        "amount": "15 gram",
        "choices": [
          "30 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "45 ml",
        "choices": [
          "45 ml",
          "30 ml",
          "40 ml",
          "60 ml"
        ]
      },
      {
        "item": "Kem sữa Rich",
        "amount": "30 ml",
        "choices": [
          "40 ml",
          "50 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Machiato",
        "amount": "80 ml",
        "choices": [
          "70 ml",
          "80 ml",
          "50 ml",
          "60 ml"
        ]
      },
      {
        "item": "Bột cacao",
        "amount": "0,50 gram",
        "choices": [
          "2 gram",
          "5 gram",
          "0,50 gram",
          "1 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Cho 80ml machiato lên trên, rắc bột cacao decor."
  },
  {
    "id": 25,
    "name": "Ca cao sữa nóng",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Bột cacao",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "40 ml",
        "choices": [
          "60 ml",
          "40 ml",
          "30 ml",
          "50 ml"
        ]
      },
      {
        "item": "Nước sôi",
        "amount": "150 ml",
        "choices": [
          "220 ml",
          "150 ml",
          "100 ml",
          "180 ml"
        ]
      }
    ],
    "note": "Trình bày: Tách sứ trắng + dĩa tròn + muỗng inox nhỏ."
  },
  {
    "id": 26,
    "name": "Ca cao sữa nóng size L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Bột cacao",
        "amount": "30 gram",
        "choices": [
          "30 gram",
          "20 gram",
          "40 gram",
          "50 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "60 ml",
        "choices": [
          "40 ml",
          "50 ml",
          "80 ml",
          "60 ml"
        ]
      },
      {
        "item": "Nước sôi",
        "amount": "220 ml",
        "choices": [
          "150 ml",
          "180 ml",
          "250 ml",
          "220 ml"
        ]
      }
    ],
    "note": "Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    "id": 27,
    "name": "Ca cao sữa đá",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Bột cacao",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "40 ml",
        "choices": [
          "60 ml",
          "40 ml",
          "30 ml",
          "50 ml"
        ]
      },
      {
        "item": "Nước sôi",
        "amount": "60 ml",
        "choices": [
          "150 ml",
          "60 ml",
          "40 ml",
          "90 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Hòa tan cacao với 60ml nước sôi, thêm sữa đặc và đá."
  },
  {
    "id": 28,
    "name": "Ca cao sữa đá size L",
    "category": "Cà phê & Cacao",
    "ingredients": [
      {
        "item": "Bột cacao",
        "amount": "30 gram",
        "choices": [
          "30 gram",
          "20 gram",
          "40 gram",
          "50 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "60 ml",
        "choices": [
          "40 ml",
          "50 ml",
          "80 ml",
          "60 ml"
        ]
      },
      {
        "item": "Nước sôi",
        "amount": "90 ml",
        "choices": [
          "150 ml",
          "220 ml",
          "90 ml",
          "60 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "Trình bày: Ly giấy L + ống hút đen phi 6."
  },
  {
    "id": 29,
    "name": "Trà đào M",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Nước cốt trà đen",
        "amount": "60 ml",
        "choices": [
          "40 ml",
          "80 ml",
          "100 ml",
          "60 ml"
        ]
      },
      {
        "item": "Nước ấm",
        "amount": "40 ml",
        "choices": [
          "60 ml",
          "40 ml",
          "30 ml",
          "50 ml"
        ]
      },
      {
        "item": "Syrup Torani đào",
        "amount": "15 ml",
        "choices": [
          "25 ml",
          "15 ml",
          "10 ml",
          "20 ml"
        ]
      },
      {
        "item": "Syrup Teisseire đào",
        "amount": "15 ml",
        "choices": [
          "25 ml",
          "15 ml",
          "10 ml",
          "20 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "10 ml",
        "choices": [
          "10 ml",
          "15 ml",
          "20 ml",
          "25 ml"
        ]
      },
      {
        "item": "Nước đào hộp",
        "amount": "20 ml",
        "choices": [
          "20 ml",
          "15 ml",
          "25 ml",
          "30 ml"
        ]
      },
      {
        "item": "Đào hộp",
        "amount": "55 gram",
        "choices": [
          "40 gram",
          "83 gram",
          "100 gram",
          "55 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "4 miếng đào + lá húng lũi + ống hút đen phi 6."
  },
  {
    "id": 30,
    "name": "Trà đào L",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Nước cốt trà đen",
        "amount": "80 ml",
        "choices": [
          "150 ml",
          "80 ml",
          "60 ml",
          "100 ml"
        ]
      },
      {
        "item": "Nước ấm",
        "amount": "50 ml",
        "choices": [
          "50 ml",
          "40 ml",
          "60 ml",
          "70 ml"
        ]
      },
      {
        "item": "Syrup Torani đào",
        "amount": "20 ml",
        "choices": [
          "30 ml",
          "20 ml",
          "15 ml",
          "25 ml"
        ]
      },
      {
        "item": "Syrup Teisseire đào",
        "amount": "20 ml",
        "choices": [
          "30 ml",
          "20 ml",
          "15 ml",
          "25 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "15 ml",
        "choices": [
          "10 ml",
          "20 ml",
          "25 ml",
          "15 ml"
        ]
      },
      {
        "item": "Nước đào hộp",
        "amount": "25 ml",
        "choices": [
          "20 ml",
          "30 ml",
          "35 ml",
          "25 ml"
        ]
      },
      {
        "item": "Đào hộp",
        "amount": "83 gram",
        "choices": [
          "70 gram",
          "100 gram",
          "83 gram",
          "55 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "6 miếng đào + lá húng lũi + ống hút đen phi 6."
  },
  {
    "id": 31,
    "name": "Trà đào cam sả M",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Cốt trà đào cam sả",
        "amount": "100 ml",
        "choices": [
          "180 ml",
          "100 ml",
          "80 ml",
          "150 ml"
        ]
      },
      {
        "item": "Nước đào",
        "amount": "20 ml",
        "choices": [
          "30 ml",
          "20 ml",
          "15 ml",
          "25 ml"
        ]
      },
      {
        "item": "Syrup Torani đào",
        "amount": "10 ml",
        "choices": [
          "20 ml",
          "25 ml",
          "10 ml",
          "15 ml"
        ]
      },
      {
        "item": "Syrup Teisseire đào",
        "amount": "10 ml",
        "choices": [
          "20 ml",
          "25 ml",
          "10 ml",
          "15 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "10 ml",
        "choices": [
          "10 ml",
          "15 ml",
          "20 ml",
          "25 ml"
        ]
      },
      {
        "item": "Chanh không hạt",
        "amount": "15 gram",
        "choices": [
          "15 gram",
          "10 gram",
          "20 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đào hộp",
        "amount": "55 gram",
        "choices": [
          "40 gram",
          "83 gram",
          "100 gram",
          "55 gram"
        ]
      },
      {
        "item": "Cam sành",
        "amount": "50 gram",
        "choices": [
          "60 gram",
          "80 gram",
          "50 gram",
          "30 gram"
        ]
      },
      {
        "item": "Sả cây",
        "amount": "15 gram",
        "choices": [
          "10 gram",
          "20 gram",
          "30 gram",
          "15 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "4 miếng đào + 1 lát cam + sả cây + 1 lá húng lũi."
  },
  {
    "id": 32,
    "name": "Trà đào cam sả L",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Cốt trà đào cam sả",
        "amount": "150 ml",
        "choices": [
          "150 ml",
          "100 ml",
          "180 ml",
          "200 ml"
        ]
      },
      {
        "item": "Nước đào",
        "amount": "25 ml",
        "choices": [
          "25 ml",
          "15 ml",
          "20 ml",
          "30 ml"
        ]
      },
      {
        "item": "Syrup Torani đào",
        "amount": "15 ml",
        "choices": [
          "25 ml",
          "15 ml",
          "10 ml",
          "20 ml"
        ]
      },
      {
        "item": "Syrup Teisseire đào",
        "amount": "15 ml",
        "choices": [
          "25 ml",
          "15 ml",
          "10 ml",
          "20 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "15 ml",
        "choices": [
          "10 ml",
          "20 ml",
          "25 ml",
          "15 ml"
        ]
      },
      {
        "item": "Chanh không hạt",
        "amount": "20 gram",
        "choices": [
          "20 gram",
          "10 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đào hộp",
        "amount": "83 gram",
        "choices": [
          "70 gram",
          "100 gram",
          "83 gram",
          "55 gram"
        ]
      },
      {
        "item": "Cam sành",
        "amount": "50 gram",
        "choices": [
          "60 gram",
          "80 gram",
          "50 gram",
          "30 gram"
        ]
      },
      {
        "item": "Sả cây",
        "amount": "15 gram",
        "choices": [
          "10 gram",
          "20 gram",
          "30 gram",
          "15 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "6 miếng đào + 1 lát cam + sả cây + 1 lá húng lũi."
  },
  {
    "id": 33,
    "name": "Trà lựu đỏ M",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà lài",
        "amount": "100 ml",
        "choices": [
          "80 ml",
          "150 ml",
          "180 ml",
          "100 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "10 ml",
        "choices": [
          "10 ml",
          "15 ml",
          "20 ml",
          "25 ml"
        ]
      },
      {
        "item": "Mứt lựu",
        "amount": "50 ml",
        "choices": [
          "55 ml",
          "60 ml",
          "50 ml",
          "40 ml"
        ]
      },
      {
        "item": "Trân châu trắng",
        "amount": "30 gram",
        "choices": [
          "30 gram",
          "20 gram",
          "40 gram",
          "50 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Shake đều, cho 30gr trân châu trắng lên miệng ly + 1 lá húng lũi."
  },
  {
    "id": 34,
    "name": "Trà lựu đỏ L",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà lài",
        "amount": "150 ml",
        "choices": [
          "120 ml",
          "180 ml",
          "150 ml",
          "100 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "10 ml",
        "choices": [
          "10 ml",
          "15 ml",
          "20 ml",
          "25 ml"
        ]
      },
      {
        "item": "Mứt lựu",
        "amount": "55 ml",
        "choices": [
          "60 ml",
          "55 ml",
          "45 ml",
          "50 ml"
        ]
      },
      {
        "item": "Trân châu trắng",
        "amount": "40 gram",
        "choices": [
          "30 gram",
          "50 gram",
          "60 gram",
          "40 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Shake đều, cho 40gr trân châu trắng lên miệng ly + 1 lá húng lũi."
  },
  {
    "id": 35,
    "name": "Trà mãng cầu M",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà lài",
        "amount": "6 gram",
        "choices": [
          "6 gram",
          "8 gram",
          "10 gram",
          "15 gram"
        ]
      },
      {
        "item": "Mãng cầu",
        "amount": "140 gram",
        "choices": [
          "140 gram",
          "100 gram",
          "200 gram",
          "250 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "100 gram",
        "choices": [
          "140 gram",
          "160 gram",
          "100 gram",
          "80 gram"
        ]
      },
      {
        "item": "Trái tắc",
        "amount": "15 gram",
        "choices": [
          "40 gram",
          "15 gram",
          "10 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "80ml nước cốt trà lài + 10ml nước lọc + 1 trái tắc lấy cốt."
  },
  {
    "id": 36,
    "name": "Trà mãng cầu L",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà lài",
        "amount": "8 gram",
        "choices": [
          "10 gram",
          "15 gram",
          "8 gram",
          "6 gram"
        ]
      },
      {
        "item": "Mãng cầu",
        "amount": "200 gram",
        "choices": [
          "140 gram",
          "160 gram",
          "250 gram",
          "200 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "140 gram",
        "choices": [
          "120 gram",
          "160 gram",
          "140 gram",
          "100 gram"
        ]
      },
      {
        "item": "Trái tắc",
        "amount": "30 gram",
        "choices": [
          "30 gram",
          "15 gram",
          "20 gram",
          "40 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "110ml nước cốt trà lài + 15ml nước lọc + 2 trái tắc lấy cốt."
  },
  {
    "id": 37,
    "name": "Trà dâu M",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà lài",
        "amount": "100 ml",
        "choices": [
          "80 ml",
          "150 ml",
          "180 ml",
          "100 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "20 ml",
        "choices": [
          "10 ml",
          "30 ml",
          "40 ml",
          "20 ml"
        ]
      },
      {
        "item": "Syrup Teisseire dâu",
        "amount": "10 ml",
        "choices": [
          "15 ml",
          "20 ml",
          "25 ml",
          "10 ml"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "30 gram",
        "choices": [
          "30 gram",
          "20 gram",
          "45 gram",
          "60 gram"
        ]
      },
      {
        "item": "Dâu tây",
        "amount": "20 gram",
        "choices": [
          "80 gram",
          "20 gram",
          "30 gram",
          "50 gram"
        ]
      },
      {
        "item": "Trái tắc",
        "amount": "15 gram",
        "choices": [
          "30 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "2 trái dâu cắt lát + 1 trái tắc cắt làm 2 + 1 lá húng lũi."
  },
  {
    "id": 38,
    "name": "Trà dâu L",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà lài",
        "amount": "150 ml",
        "choices": [
          "120 ml",
          "180 ml",
          "150 ml",
          "100 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "30 ml",
        "choices": [
          "40 ml",
          "50 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Syrup Teisseire dâu",
        "amount": "15 ml",
        "choices": [
          "20 ml",
          "25 ml",
          "15 ml",
          "10 ml"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "45 gram",
        "choices": [
          "50 gram",
          "60 gram",
          "45 gram",
          "30 gram"
        ]
      },
      {
        "item": "Dâu tây",
        "amount": "20 gram",
        "choices": [
          "80 gram",
          "20 gram",
          "30 gram",
          "50 gram"
        ]
      },
      {
        "item": "Trái tắc",
        "amount": "15 gram",
        "choices": [
          "30 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "2 trái dâu cắt lát + 1 trái tắc cắt làm 2 + 1 lá húng lũi."
  },
  {
    "id": 39,
    "name": "Trà sữa truyền thống M",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Hỗn hợp trà sữa truyền thống",
        "amount": "150 ml",
        "choices": [
          "120 ml",
          "200 ml",
          "230 ml",
          "150 ml"
        ]
      },
      {
        "item": "Trân châu trắng",
        "amount": "60 gram",
        "choices": [
          "100 gram",
          "60 gram",
          "40 gram",
          "80 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Trình bày: Ly trà - nước ép + muỗng nhựa đen + ống hút trân châu."
  },
  {
    "id": 40,
    "name": "Trà sữa truyền thống L",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trân Châu Đen",
        "amount": "80 gram",
        "choices": [
          "100 gram",
          "120 gram",
          "80 gram",
          "60 gram"
        ]
      },
      {
        "item": "Trà đen",
        "amount": "15 gram",
        "choices": [
          "30 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "51 ml",
        "choices": [
          "40 ml",
          "60 ml",
          "70 ml",
          "51 ml"
        ]
      },
      {
        "item": "Bột sữa",
        "amount": "17 gram",
        "choices": [
          "10 gram",
          "20 gram",
          "30 gram",
          "17 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "230ml hỗn hợp trà sữa đã ướp lạnh + ly giấy L + ống hút trân châu."
  },
  {
    "id": 41,
    "name": "Trà sữa Oolong Lài M",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Hỗn hợp trà sữa oolong lài",
        "amount": "150 ml",
        "choices": [
          "230 ml",
          "150 ml",
          "120 ml",
          "200 ml"
        ]
      },
      {
        "item": "Trân châu trắng",
        "amount": "60 gram",
        "choices": [
          "100 gram",
          "60 gram",
          "40 gram",
          "80 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Trình bày: Ly trà - nước ép + muỗng nhựa đen + ống hút trân châu."
  },
  {
    "id": 42,
    "name": "Trà sữa Oolong Lài L",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trân Châu Đen",
        "amount": "80 gram",
        "choices": [
          "100 gram",
          "120 gram",
          "80 gram",
          "60 gram"
        ]
      },
      {
        "item": "Trà lài",
        "amount": "11 gram",
        "choices": [
          "11 gram",
          "8 gram",
          "15 gram",
          "20 gram"
        ]
      },
      {
        "item": "Trà oolong",
        "amount": "5 gram",
        "choices": [
          "5 gram",
          "3 gram",
          "10 gram",
          "15 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "63 ml",
        "choices": [
          "63 ml",
          "50 ml",
          "60 ml",
          "80 ml"
        ]
      },
      {
        "item": "Bột sữa",
        "amount": "17 gram",
        "choices": [
          "10 gram",
          "20 gram",
          "30 gram",
          "17 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "230ml hỗn hợp trà sữa + ly giấy L + ống hút trân châu."
  },
  {
    "id": 43,
    "name": "Trà sữa hồng treo gió M",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Hỗn hợp trà sữa",
        "amount": "150 ml",
        "choices": [
          "150 ml",
          "120 ml",
          "200 ml",
          "230 ml"
        ]
      },
      {
        "item": "Trân châu trắng",
        "amount": "60 gram",
        "choices": [
          "100 gram",
          "60 gram",
          "40 gram",
          "80 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "10 ml",
        "choices": [
          "10 ml",
          "15 ml",
          "20 ml",
          "30 ml"
        ]
      },
      {
        "item": "Hồng treo gió",
        "amount": "20 gram",
        "choices": [
          "30 gram",
          "40 gram",
          "20 gram",
          "15 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Trang trí 20gr hồng treo gió cắt miếng."
  },
  {
    "id": 44,
    "name": "Trà sữa hồng treo gió L",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trân Châu Đen",
        "amount": "80 gram",
        "choices": [
          "100 gram",
          "120 gram",
          "80 gram",
          "60 gram"
        ]
      },
      {
        "item": "Trà đen",
        "amount": "15 gram",
        "choices": [
          "30 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "66 ml",
        "choices": [
          "80 ml",
          "66 ml",
          "50 ml",
          "60 ml"
        ]
      },
      {
        "item": "Bột sữa",
        "amount": "17 gram",
        "choices": [
          "10 gram",
          "20 gram",
          "30 gram",
          "17 gram"
        ]
      },
      {
        "item": "Hồng treo gió",
        "amount": "30 gram",
        "choices": [
          "50 gram",
          "30 gram",
          "20 gram",
          "40 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "230ml hỗn hợp trà sữa + 15ml sữa đặc đánh bọt + 30gr hồng treo gió."
  },
  {
    "id": 45,
    "name": "Trà hồng giòn Đà Lạt M",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà lài",
        "amount": "3 gram",
        "choices": [
          "4 gram",
          "5 gram",
          "8 gram",
          "3 gram"
        ]
      },
      {
        "item": "Hồng giòn",
        "amount": "80 ml",
        "choices": [
          "60 ml",
          "100 ml",
          "125 ml",
          "80 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "50 ml",
        "choices": [
          "50 ml",
          "30 ml",
          "60 ml",
          "75 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Ống hút đen phi 6 + 200gr đá."
  },
  {
    "id": 46,
    "name": "Trà hồng giòn Đà Lạt L",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà lài",
        "amount": "4 gram",
        "choices": [
          "6 gram",
          "8 gram",
          "4 gram",
          "3 gram"
        ]
      },
      {
        "item": "Hồng giòn",
        "amount": "125 ml",
        "choices": [
          "80 ml",
          "100 ml",
          "150 ml",
          "125 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "75 ml",
        "choices": [
          "90 ml",
          "75 ml",
          "50 ml",
          "60 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Ống hút đen phi 6 + 200gr đá."
  },
  {
    "id": 47,
    "name": "Lipton đá",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Nước sôi",
        "amount": "70 ml",
        "choices": [
          "70 ml",
          "50 ml",
          "100 ml",
          "150 ml"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "35 gram",
        "choices": [
          "20 gram",
          "30 gram",
          "50 gram",
          "35 gram"
        ]
      },
      {
        "item": "Chanh không hạt",
        "amount": "65 gram",
        "choices": [
          "30 gram",
          "50 gram",
          "80 gram",
          "65 gram"
        ]
      },
      {
        "item": "Chanh không hạt (decor)",
        "amount": "5 gram",
        "choices": [
          "10 gram",
          "15 gram",
          "20 gram",
          "5 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "260 gram",
        "choices": [
          "260 gram",
          "200 gram",
          "250 gram",
          "300 gram"
        ]
      }
    ],
    "note": "1 gói trà lipton + 1 lá húng lũi + 1 lát chanh."
  },
  {
    "id": 48,
    "name": "Lipton nóng",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Nước sôi",
        "amount": "150 ml",
        "choices": [
          "200 ml",
          "150 ml",
          "70 ml",
          "120 ml"
        ]
      },
      {
        "item": "Chanh không hạt",
        "amount": "30 gram",
        "choices": [
          "15 gram",
          "50 gram",
          "65 gram",
          "30 gram"
        ]
      },
      {
        "item": "Chanh không hạt (decor)",
        "amount": "5 gram",
        "choices": [
          "10 gram",
          "15 gram",
          "20 gram",
          "5 gram"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "10 gram",
        "choices": [
          "20 gram",
          "35 gram",
          "10 gram",
          "15 gram"
        ]
      }
    ],
    "note": "1 gói trà lipton + tách sứ trắng + dĩa tròn + muỗng inox nhỏ."
  },
  {
    "id": 49,
    "name": "Nước ép dưa hấu M",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Dưa hấu",
        "amount": "280 gram",
        "choices": [
          "280 gram",
          "200 gram",
          "350 gram",
          "410 gram"
        ]
      },
      {
        "item": "Nước lọc",
        "amount": "10 ml",
        "choices": [
          "20 ml",
          "30 ml",
          "10 ml",
          "15 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Ép 150ml nước cốt dưa hấu + 10ml nước đường."
  },
  {
    "id": 50,
    "name": "Nước ép dưa hấu L",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Dưa hấu",
        "amount": "410 gram",
        "choices": [
          "500 gram",
          "410 gram",
          "280 gram",
          "350 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "15 ml",
        "choices": [
          "10 ml",
          "20 ml",
          "30 ml",
          "15 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "Ép 230ml nước cốt dưa hấu + 15ml nước đường + ly giấy L."
  },
  {
    "id": 51,
    "name": "Nước ép thơm M",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Trái thơm",
        "amount": "350 gram",
        "choices": [
          "250 gram",
          "450 gram",
          "600 gram",
          "350 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "20 ml",
        "choices": [
          "15 ml",
          "30 ml",
          "40 ml",
          "20 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Ép 150ml nước cốt thơm + 20ml nước đường."
  },
  {
    "id": 52,
    "name": "Nước ép thơm L",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Trái thơm",
        "amount": "600 gram",
        "choices": [
          "700 gram",
          "600 gram",
          "350 gram",
          "500 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "30 ml",
        "choices": [
          "40 ml",
          "50 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "Ép 230ml nước cốt thơm + 30ml nước đường + ly giấy L."
  },
  {
    "id": 53,
    "name": "Nước ép táo M",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Táo",
        "amount": "250 gram",
        "choices": [
          "300 gram",
          "370 gram",
          "250 gram",
          "200 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "5 ml",
        "choices": [
          "5 ml",
          "10 ml",
          "15 ml",
          "20 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Ép 150ml nước cốt táo + 20gr táo cắt nửa hình tròn decor."
  },
  {
    "id": 54,
    "name": "Nước ép táo L",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Táo",
        "amount": "370 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "450 gram",
          "370 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "8 ml",
        "choices": [
          "20 ml",
          "8 ml",
          "5 ml",
          "15 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "Ép 230ml nước cốt táo + 20gr táo cắt decor + ly giấy L."
  },
  {
    "id": 55,
    "name": "Đá chanh M",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Chanh không hạt",
        "amount": "100 gram",
        "choices": [
          "180 gram",
          "100 gram",
          "80 gram",
          "150 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "50 gram",
        "choices": [
          "60 gram",
          "80 gram",
          "50 gram",
          "40 gram"
        ]
      },
      {
        "item": "Muối",
        "amount": "1 gram",
        "choices": [
          "1 gram",
          "2 gram",
          "3 gram",
          "4 gram"
        ]
      },
      {
        "item": "Nước lọc",
        "amount": "30 ml",
        "choices": [
          "30 ml",
          "20 ml",
          "50 ml",
          "70 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "30ml nước cốt chanh + 5gr lát chanh decor."
  },
  {
    "id": 56,
    "name": "Đá chanh L",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Chanh không hạt",
        "amount": "180 gram",
        "choices": [
          "220 gram",
          "180 gram",
          "100 gram",
          "150 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "80 gram",
        "choices": [
          "50 gram",
          "60 gram",
          "100 gram",
          "80 gram"
        ]
      },
      {
        "item": "Muối",
        "amount": "2 gram",
        "choices": [
          "1 gram",
          "3 gram",
          "4 gram",
          "2 gram"
        ]
      },
      {
        "item": "Nước lọc",
        "amount": "50 ml",
        "choices": [
          "70 ml",
          "100 ml",
          "50 ml",
          "30 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "50ml nước cốt chanh + 5gr lát chanh decor + ly giấy L."
  },
  {
    "id": 57,
    "name": "Chanh nóng M",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Chanh không hạt",
        "amount": "100 gram",
        "choices": [
          "180 gram",
          "100 gram",
          "80 gram",
          "150 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "50 gram",
        "choices": [
          "60 gram",
          "80 gram",
          "50 gram",
          "40 gram"
        ]
      },
      {
        "item": "Muối",
        "amount": "1 gram",
        "choices": [
          "1 gram",
          "2 gram",
          "3 gram",
          "4 gram"
        ]
      },
      {
        "item": "Nước sôi",
        "amount": "150 ml",
        "choices": [
          "220 ml",
          "150 ml",
          "100 ml",
          "180 ml"
        ]
      },
      {
        "item": "Chanh không hạt (decor)",
        "amount": "10 gram",
        "choices": [
          "5 gram",
          "15 gram",
          "20 gram",
          "10 gram"
        ]
      }
    ],
    "note": "30ml nước cốt chanh + tách sứ trắng + dĩa tròn + muỗng inox nhỏ."
  },
  {
    "id": 58,
    "name": "Cam vắt M",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Cam sành",
        "amount": "420 gram",
        "choices": [
          "600 gram",
          "420 gram",
          "300 gram",
          "500 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 ml",
          "30 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "180ml nước cam + 20ml nước đường + 200gr đá."
  },
  {
    "id": 59,
    "name": "Cam vắt L",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Cam sành",
        "amount": "600 gram",
        "choices": [
          "700 gram",
          "600 gram",
          "420 gram",
          "500 gram"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "30 gram",
        "choices": [
          "30 gram",
          "20 gram",
          "40 gram",
          "50 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "Ép 270ml nước cốt cam + 30ml nước đường + ly giấy L."
  },
  {
    "id": 60,
    "name": "Nước ép chanh dây M",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Chanh dây",
        "amount": "150 gram",
        "choices": [
          "200 gram",
          "250 gram",
          "150 gram",
          "100 gram"
        ]
      },
      {
        "item": "Nước lọc",
        "amount": "70 ml",
        "choices": [
          "70 ml",
          "50 ml",
          "90 ml",
          "110 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "40 ml",
        "choices": [
          "60 ml",
          "40 ml",
          "30 ml",
          "50 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Ép lấy 40ml nước cốt chanh dây (ép 2-3 lần)."
  },
  {
    "id": 61,
    "name": "Nước ép chanh dây L",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Chanh dây",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      },
      {
        "item": "Nước lọc",
        "amount": "110 ml",
        "choices": [
          "130 ml",
          "110 ml",
          "70 ml",
          "90 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "60 ml",
        "choices": [
          "40 ml",
          "50 ml",
          "80 ml",
          "60 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "300 gram",
        "choices": [
          "350 gram",
          "300 gram",
          "200 gram",
          "250 gram"
        ]
      }
    ],
    "note": "Ép lấy 60ml nước cốt chanh dây + ly giấy L."
  },
  {
    "id": 62,
    "name": "Dừa tươi",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Dừa tươi",
        "amount": "1 trái",
        "choices": [
          "4 trái",
          "1 trái",
          "2 trái",
          "3 trái"
        ]
      }
    ],
    "note": "Trình bày: Trái dừa + dĩa sứ trắng nhỏ + muỗng inox + ống hút đen phi 6."
  },
  {
    "id": 63,
    "name": "Red Bull",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Red Bull",
        "amount": "1 lon",
        "choices": [
          "1 lon",
          "2 lon",
          "3 lon",
          "4 lon"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "1 lon Red Bull + 1 ly nước đá 200gr."
  },
  {
    "id": 64,
    "name": "Coca Cola",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Coca Cola",
        "amount": "1 lon",
        "choices": [
          "4 lon",
          "1 lon",
          "2 lon",
          "3 lon"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "1 lon Coca Cola + 1 ly nước đá 200gr."
  },
  {
    "id": 65,
    "name": "Sting dâu",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Sting dâu",
        "amount": "1 lon",
        "choices": [
          "3 lon",
          "4 lon",
          "1 lon",
          "2 lon"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "1 lon Sting dâu + 1 ly nước đá 200gr."
  },
  {
    "id": 66,
    "name": "Nước suối Aquafina",
    "category": "Nước ép & Giải khát",
    "ingredients": [
      {
        "item": "Nước suối",
        "amount": "1 lon",
        "choices": [
          "1 lon",
          "2 lon",
          "3 lon",
          "4 lon"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "1 lon Aquafina + 1 ly nước đá 200gr."
  },
  {
    "id": 67,
    "name": "Sinh tố dâu",
    "category": "Sinh tố",
    "ingredients": [
      {
        "item": "Dâu tây",
        "amount": "90 gram",
        "choices": [
          "80 gram",
          "130 gram",
          "90 gram",
          "60 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "30 ml",
        "choices": [
          "40 ml",
          "50 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Sữa tươi",
        "amount": "30 ml",
        "choices": [
          "20 ml",
          "40 ml",
          "50 ml",
          "30 ml"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "15 gram",
        "choices": [
          "30 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "80gr dâu đã sơ chế + 15ml nước đường. Ống hút đen phi 8."
  },
  {
    "id": 68,
    "name": "Sinh tố bơ",
    "category": "Sinh tố",
    "ingredients": [
      {
        "item": "Bơ sáp",
        "amount": "130 gram",
        "choices": [
          "100 gram",
          "150 gram",
          "130 gram",
          "80 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "40 ml",
        "choices": [
          "60 ml",
          "40 ml",
          "30 ml",
          "50 ml"
        ]
      },
      {
        "item": "Sữa tươi",
        "amount": "40 ml",
        "choices": [
          "50 ml",
          "60 ml",
          "40 ml",
          "30 ml"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "20 gram",
        "choices": [
          "40 gram",
          "20 gram",
          "15 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "80gr thịt bơ đã sơ chế + 20ml nước đường. Ống hút đen phi 8."
  },
  {
    "id": 69,
    "name": "Sinh tố mãng cầu",
    "category": "Sinh tố",
    "ingredients": [
      {
        "item": "Mãng cầu",
        "amount": "140 gram",
        "choices": [
          "140 gram",
          "100 gram",
          "130 gram",
          "200 gram"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "30 ml",
        "choices": [
          "40 ml",
          "50 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Sữa tươi",
        "amount": "30 ml",
        "choices": [
          "20 ml",
          "40 ml",
          "50 ml",
          "30 ml"
        ]
      },
      {
        "item": "Đường cát",
        "amount": "15 gram",
        "choices": [
          "30 gram",
          "15 gram",
          "10 gram",
          "20 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "100gr thịt mãng cầu đã sơ chế + 15ml nước đường. Ống hút đen phi 8."
  },
  {
    "name": "Trà lài vải M",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Nước cốt trà lài",
        "amount": "80 ml",
        "choices": [
          "80 ml",
          "60 ml",
          "100 ml",
          "110 ml"
        ]
      },
      {
        "item": "Nước lọc",
        "amount": "10 ml",
        "choices": [
          "20 ml",
          "30 ml",
          "10 ml",
          "15 ml"
        ]
      },
      {
        "item": "Syrup Davinci vải",
        "amount": "10 ml",
        "choices": [
          "15 ml",
          "20 ml",
          "25 ml",
          "10 ml"
        ]
      },
      {
        "item": "Syrup Torani vải",
        "amount": "15 ml",
        "choices": [
          "10 ml",
          "20 ml",
          "25 ml",
          "15 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "10 ml",
        "choices": [
          "10 ml",
          "15 ml",
          "20 ml",
          "25 ml"
        ]
      },
      {
        "item": "Chanh không hạt",
        "amount": "15 gram",
        "choices": [
          "15 gram",
          "10 gram",
          "25 gram",
          "30 gram"
        ]
      },
      {
        "item": "Nước vải hộp",
        "amount": "40 ml",
        "choices": [
          "40 ml",
          "30 ml",
          "50 ml",
          "60 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      },
      {
        "item": "Vải hộp",
        "amount": "3 trái",
        "choices": [
          "4 trái",
          "5 trái",
          "3 trái",
          "2 trái"
        ]
      }
    ],
    "note": "5ml cốt chanh + 3 trái vải xiên que + 2 lát chanh + húng lũi + ống hút đen phi 6.",
    "id": 70
  },
  {
    "name": "Trà lài vải L",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Nước cốt trà lài",
        "amount": "110 ml",
        "choices": [
          "100 ml",
          "150 ml",
          "110 ml",
          "80 ml"
        ]
      },
      {
        "item": "Nước lọc",
        "amount": "20 ml",
        "choices": [
          "30 ml",
          "20 ml",
          "10 ml",
          "15 ml"
        ]
      },
      {
        "item": "Syrup Davinci vải",
        "amount": "15 ml",
        "choices": [
          "20 ml",
          "25 ml",
          "15 ml",
          "10 ml"
        ]
      },
      {
        "item": "Syrup Torani vải",
        "amount": "20 ml",
        "choices": [
          "15 ml",
          "25 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "15 ml",
        "choices": [
          "10 ml",
          "20 ml",
          "25 ml",
          "15 ml"
        ]
      },
      {
        "item": "Chanh không hạt",
        "amount": "25 gram",
        "choices": [
          "15 gram",
          "20 gram",
          "30 gram",
          "25 gram"
        ]
      },
      {
        "item": "Nước vải hộp",
        "amount": "60 ml",
        "choices": [
          "50 ml",
          "80 ml",
          "60 ml",
          "40 ml"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      },
      {
        "item": "Vải hộp",
        "amount": "5 trái",
        "choices": [
          "5 trái",
          "3 trái",
          "4 trái",
          "6 trái"
        ]
      }
    ],
    "note": "15ml cốt chanh + 5 trái vải xiên que + 2 lát chanh + húng lũi + ống hút đen phi 6.",
    "id": 71
  },
  {
    "name": "Trà sen vàng machiato M",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà lài",
        "amount": "100 ml",
        "choices": [
          "80 ml",
          "120 ml",
          "150 ml",
          "100 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "20 ml",
        "choices": [
          "15 ml",
          "25 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Nước sen",
        "amount": "20 ml",
        "choices": [
          "15 ml",
          "30 ml",
          "40 ml",
          "20 ml"
        ]
      },
      {
        "item": "Machiato sản xuất",
        "amount": "50 ml",
        "choices": [
          "60 ml",
          "70 ml",
          "50 ml",
          "40 ml"
        ]
      },
      {
        "item": "Hạt sen ngâm",
        "amount": "30 gram",
        "choices": [
          "20 gram",
          "40 gram",
          "50 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Cho 50ml machiato + 30gr hạt sen trang trí trên miệng ly. Ống hút đen phi 6 + muỗng nhựa đen.",
    "id": 72
  },
  {
    "name": "Trà sen vàng machiato L",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà lài",
        "amount": "150 ml",
        "choices": [
          "120 ml",
          "180 ml",
          "150 ml",
          "100 ml"
        ]
      },
      {
        "item": "Đường nước",
        "amount": "25 ml",
        "choices": [
          "20 ml",
          "30 ml",
          "25 ml",
          "15 ml"
        ]
      },
      {
        "item": "Nước sen",
        "amount": "30 ml",
        "choices": [
          "25 ml",
          "40 ml",
          "30 ml",
          "20 ml"
        ]
      },
      {
        "item": "Machiato sản xuất",
        "amount": "70 ml",
        "choices": [
          "70 ml",
          "50 ml",
          "60 ml",
          "80 ml"
        ]
      },
      {
        "item": "Hạt sen ngâm",
        "amount": "40 gram",
        "choices": [
          "50 gram",
          "60 gram",
          "40 gram",
          "30 gram"
        ]
      },
      {
        "item": "Đá",
        "amount": "200 gram",
        "choices": [
          "250 gram",
          "300 gram",
          "200 gram",
          "150 gram"
        ]
      }
    ],
    "note": "Cho 70ml machiato + 40gr hạt sen trang trí trên miệng ly. Ống hút đen phi 6 + muỗng nhựa đen.",
    "id": 73
  },
  {
    "name": "Machiato sản xuất (500ml)",
    "category": "Sinh tố",
    "ingredients": [
      {
        "item": "Kem sữa Rich",
        "amount": "400 ml",
        "choices": [
          "500 ml",
          "400 ml",
          "300 ml",
          "350 ml"
        ]
      },
      {
        "item": "Sữa đặc",
        "amount": "50 ml",
        "choices": [
          "50 ml",
          "30 ml",
          "40 ml",
          "60 ml"
        ]
      },
      {
        "item": "Bột sữa",
        "amount": "40 gram",
        "choices": [
          "30 gram",
          "50 gram",
          "60 gram",
          "40 gram"
        ]
      },
      {
        "item": "Muối",
        "amount": "4 gram",
        "choices": [
          "5 gram",
          "4 gram",
          "2 gram",
          "3 gram"
        ]
      }
    ],
    "note": "Xay sệt, để tủ mát 30 phút trước khi dùng. Bảo quản tủ mát, HSD 48 giờ.",
    "id": 74
  },
  {
    "name": "HD cốt trà đào cam sả (5 ly / 500ml)",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà đào túi lọc",
        "amount": "5 gói",
        "choices": [
          "3 gói",
          "4 gói",
          "6 gói",
          "5 gói"
        ]
      },
      {
        "item": "Sả cây",
        "amount": "70 gram",
        "choices": [
          "80 gram",
          "100 gram",
          "70 gram",
          "50 gram"
        ]
      },
      {
        "item": "Nước lọc",
        "amount": "600 ml",
        "choices": [
          "800 ml",
          "600 ml",
          "500 ml",
          "700 ml"
        ]
      }
    ],
    "note": "Đập dập 3 cây sả bỏ vào nước nấu sôi, tắt bếp thả 5 gói trà ủ 10 phút, lọc lấy 500ml cốt.",
    "id": 75
  },
  {
    "name": "HD cốt trà lài (5 ly / 400ml)",
    "category": "Trà trái cây & Trà sữa",
    "ingredients": [
      {
        "item": "Trà lài",
        "amount": "30 gram",
        "choices": [
          "20 gram",
          "40 gram",
          "50 gram",
          "30 gram"
        ]
      },
      {
        "item": "Nước lọc",
        "amount": "600 ml",
        "choices": [
          "800 ml",
          "600 ml",
          "500 ml",
          "700 ml"
        ]
      }
    ],
    "note": "Nấu sôi 4-7 phút, ủ 10 phút (không quá 10 phút tránh chát), dùng trong ngày.",
    "id": 76
  }
];

// ===== TRẠNG THÁI TRÒ CHƠI =====
let totalScore = 0;
let streak = 0;
let currentOrder = null;
let currentQuizAnswer = null;
let fcFiltered = [...RECIPES];
let fcIndex = 0;

// ===== HIỆU ỨNG ÂM THANH (WEB AUDIO API) =====
function playSound(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (type === "correct") {
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } else {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.setValueAtTime(175, ctx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    }
  } catch (e) {}
}

function updateScore(isCorrect, points = 10) {
  if (isCorrect) {
    totalScore += points;
    streak += 1;
    playSound("correct");
  } else {
    streak = 0;
    playSound("wrong");
  }
  document.getElementById("total-score").textContent = totalScore;
  document.getElementById("streak-count").textContent = `${streak} 🔥`;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ===== CHUYỂN TAB =====
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".mode-panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`mode-${btn.dataset.mode}`).classList.add("active");
  });
});

// ===== CHẾ ĐỘ 1: PHA CHẾ THEO ĐƠN =====
function loadNewOrder() {
  currentOrder = pickRandom(RECIPES);
  document.getElementById("order-category").textContent = currentOrder.category;
  document.getElementById("order-title").textContent = currentOrder.name;

  const container = document.getElementById("order-ingredients");
  container.innerHTML = "";

  currentOrder.ingredients.forEach((ing, idx) => {
    const row = document.createElement("div");
    row.className = "ing-row";
    row.id = `order-row-${idx}`;

    const label = document.createElement("label");
    label.textContent = ing.item;

    const select = document.createElement("select");
    select.id = `order-select-${idx}`;
    const defaultOpt = document.createElement("option");
    defaultOpt.value = "";
    defaultOpt.textContent = "-- Chọn định lượng --";
    select.appendChild(defaultOpt);

    ing.choices.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      select.appendChild(opt);
    });

    row.appendChild(label);
    row.appendChild(select);
    container.appendChild(row);
  });

  const resultBox = document.getElementById("order-result");
  resultBox.className = "result-box hidden";
  resultBox.innerHTML = "";
}

document.getElementById("btn-next-order").addEventListener("click", loadNewOrder);

document.getElementById("btn-check-order").addEventListener("click", () => {
  if (!currentOrder) return;
  let correctCount = 0;
  let details = [];

  currentOrder.ingredients.forEach((ing, idx) => {
    const row = document.getElementById(`order-row-${idx}`);
    const select = document.getElementById(`order-select-${idx}`);
    row.classList.remove("correct", "wrong");

    if (select.value === ing.amount) {
      row.classList.add("correct");
      correctCount++;
    } else {
      row.classList.add("wrong");
      details.push(`${ing.item}: <strong>${ing.amount}</strong>`);
    }
  });

  const total = currentOrder.ingredients.length;
  const resultBox = document.getElementById("order-result");
  resultBox.classList.remove("hidden", "success", "error");

  if (correctCount === total) {
    updateScore(true, 20);
    resultBox.classList.add("success");
    resultBox.innerHTML = `<strong>Chuẩn Barista! (${correctCount}/${total})</strong> +20 điểm<br><small>${currentOrder.note}</small>`;
  } else {
    updateScore(false);
    resultBox.classList.add("error");
    resultBox.innerHTML = `<strong>Đúng ${correctCount}/${total} nguyên liệu.</strong><br>Cần sửa lại: ${details.join(" • ")}<br><small>${currentOrder.note}</small>`;
  }
});

// ===== CHẾ ĐỘ 2: TRẮC NGHIỆM NHANH =====
function loadNewQuiz() {
  const recipe = pickRandom(RECIPES);
  const ing = pickRandom(recipe.ingredients);
  currentQuizAnswer = ing.amount;

  document.getElementById("quiz-question").textContent =
    `Món "${recipe.name}" cần bao nhiêu "${ing.item}"?`;

  const optionsDiv = document.getElementById("quiz-options");
  optionsDiv.innerHTML = "";

  const shuffled = [...ing.choices].sort(() => Math.random() - 0.5);
  shuffled.forEach((choice) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt-btn";
    btn.textContent = choice;
    btn.addEventListener("click", () => handleQuizAnswer(btn, choice, recipe));
    optionsDiv.appendChild(btn);
  });

  document.getElementById("quiz-feedback").className = "result-box hidden";
  document.getElementById("btn-next-quiz").classList.add("hidden");
}

function handleQuizAnswer(clickedBtn, choice, recipe) {
  const allBtns = document.querySelectorAll(".quiz-opt-btn");
  allBtns.forEach((b) => {
    b.disabled = true;
    if (b.textContent === currentQuizAnswer) {
      b.classList.add("correct");
    }
  });

  const feedback = document.getElementById("quiz-feedback");
  feedback.classList.remove("hidden", "success", "error");

  if (choice === currentQuizAnswer) {
    updateScore(true, 10);
    feedback.classList.add("success");
    feedback.innerHTML = `<strong>Chính xác! +10 điểm.</strong><br><small>${recipe.note}</small>`;
  } else {
    clickedBtn.classList.add("wrong");
    updateScore(false);
    feedback.classList.add("error");
    feedback.innerHTML = `<strong>Chưa đúng!</strong> Đáp án chuẩn là <strong>${currentQuizAnswer}</strong>.<br><small>${recipe.note}</small>`;
  }

  document.getElementById("btn-next-quiz").classList.remove("hidden");
}

document.getElementById("btn-next-quiz").addEventListener("click", loadNewQuiz);

// ===== CHẾ ĐỘ 3: THẺ GHI NHỚ (FLASHCARDS) =====
function renderFlashcard() {
  const card = document.getElementById("flashcard");
  card.classList.remove("flipped");

  if (fcFiltered.length === 0) return;
  const r = fcFiltered[fcIndex];

  document.getElementById("fc-counter").textContent = `${fcIndex + 1} / ${fcFiltered.length}`;
  document.getElementById("fc-category").textContent = r.category;
  document.getElementById("fc-title").textContent = r.name;
  document.getElementById("fc-back-title").textContent = r.name;
  document.getElementById("fc-note").textContent = r.note;

  const ul = document.getElementById("fc-ingredients");
  ul.innerHTML = r.ingredients.map((i) => `<li><strong>${i.item}:</strong> ${i.amount}</li>`).join("");
}

document.getElementById("flashcard").addEventListener("click", () => {
  document.getElementById("flashcard").classList.toggle("flipped");
});

document.getElementById("btn-fc-flip").addEventListener("click", () => {
  document.getElementById("flashcard").classList.toggle("flipped");
});

document.getElementById("btn-fc-prev").addEventListener("click", () => {
  fcIndex = (fcIndex - 1 + fcFiltered.length) % fcFiltered.length;
  renderFlashcard();
});

document.getElementById("btn-fc-next").addEventListener("click", () => {
  fcIndex = (fcIndex + 1) % fcFiltered.length;
  renderFlashcard();
});

document.getElementById("fc-category-filter").addEventListener("change", (e) => {
  const val = e.target.value;
  fcFiltered = val === "all" ? [...RECIPES] : RECIPES.filter((r) => r.category === val);
  fcIndex = 0;
  renderFlashcard();
});

// ===== CHẾ ĐỘ 4: SỔ TAY CÔNG THỨC =====
function renderBook() {
  const query = document.getElementById("book-search").value.toLowerCase().trim();
  const cat = document.getElementById("book-category").value;

  const filtered = RECIPES.filter((r) => {
    const matchCat = cat === "all" || r.category === cat;
    const matchText =
      r.name.toLowerCase().includes(query) ||
      r.ingredients.some((i) => i.item.toLowerCase().includes(query));
    return matchCat && matchText;
  });

  const grid = document.getElementById("book-grid");
  if (filtered.length === 0) {
    grid.innerHTML = `<p style="color: var(--muted);">Không tìm thấy món nào phù hợp.</p>`;
    return;
  }

  grid.innerHTML = filtered
    .map(
      (r) => `
      <div class="book-card">
        <span class="badge">${r.category}</span>
        <h3>${r.name}</h3>
        <ul>
          ${r.ingredients.map((i) => `<li><strong>${i.item}:</strong> ${i.amount}</li>`).join("")}
        </ul>
        <p class="note">${r.note}</p>
      </div>
    `
    )
    .join("");
}

document.getElementById("book-search").addEventListener("input", renderBook);
document.getElementById("book-category").addEventListener("change", renderBook);

// ===== KHỞI TẠO =====
loadNewOrder();
loadNewQuiz();
renderFlashcard();
renderBook();
