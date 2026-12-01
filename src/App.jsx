import React, { useState, useEffect } from 'react';
import { Calendar, ChevronRight, ChevronLeft, Utensils, Info, MapPin, Clock, Moon, Sun, Grid, List, Leaf, ArrowRightLeft, RefreshCw, Languages } from 'lucide-react';

// AGÜ Kurumsal Renkleri:
// Kırmızı: #C41230

// Çoklu Dil Desteği İçin Veri Yapısı
const RAW_MENU_ITEMS = [
  // 1. Hafta - Ocak 2026
  {
    date: '2026-01-02',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Köy Çorba', en: 'Village Soup', c: 130 },
    main: { tr: 'Çiftlik Köfte', en: 'Farm Meatballs', c: 450 },
    veg: { tr: 'Barbunya Plaki', en: 'Kidney Beans in Olive Oil', c: 330 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 300 },
    extra: { tr: 'Haydari', en: 'Haydari (Yogurt Dip)', c: 120 }
  },

  // 2. Hafta
  {
    date: '2026-01-05',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 130 },
    main: { tr: 'Piliç Fajita', en: 'Chicken Fajita', c: 480 },
    veg: { tr: 'Beşamel Soslu Brokoli', en: 'Broccoli with Bechamel Sauce', c: 280 },
    side: { tr: 'Soslu Makarna', en: 'Pasta with Sauce', c: 320 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 80 }
  },
  {
    date: '2026-01-06',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Şafak Çorba', en: 'Safak Soup', c: 150 },
    main: { tr: 'Kıymalı Sebze Sote', en: 'Sautéed Vegetables with Minced Meat', c: 350 },
    veg: { tr: 'Zeytinyağlı Pırasa', en: 'Leeks in Olive Oil', c: 250 },
    side: { tr: 'Meyhane Pilavı', en: 'Bulgur Pilaf with Vegetables', c: 320 },
    extra: { tr: 'Cacık', en: 'Tzatziki', c: 110 }
  },
  {
    date: '2026-01-07',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 150 },
    main: { tr: 'İzmir Köfte', en: 'Izmir Meatballs', c: 540 },
    veg: { tr: 'Dolma Biber', en: 'Stuffed Peppers', c: 180 },
    side: { tr: 'Börek', en: 'Pastry (Börek)', c: 380 },
    extra: { tr: 'Supangle', en: 'Supangle (Chocolate Pudding)', c: 300 }
  },
  {
    date: '2026-01-08',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Arapaşı Çorba', en: 'Arapasi Soup', c: 140 },
    main: { tr: 'Etli Nohut', en: 'Chickpea Stew with Meat', c: 430 },
    veg: { tr: 'Etsiz Nohut', en: 'Chickpea Stew (Meatless)', c: 350 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 300 },
    extra: { tr: 'Mısırlı Salata', en: 'Corn Salad', c: 150 }
  },
  {
    date: '2026-01-09',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Yayla Çorba', en: 'Yayla (Yogurt) Soup', c: 100 },
    main: { tr: 'Ankara Tava', en: 'Ankara Casserole', c: 420 },
    veg: { tr: 'Arpa Şehriye Pilavı', en: 'Orzo Pilaf', c: 300 },
    side: { tr: 'Zeytinyağlı Fasulye', en: 'Green Beans in Olive Oil', c: 250 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 80 }
  },

  // 3. Hafta
  {
    date: '2026-01-12',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 140 },
    main: { tr: 'Piliç Roti', en: 'Roast Chicken', c: 320 },
    veg: { tr: 'Sebze Buketi', en: 'Vegetable Bouquet', c: 200 },
    side: { tr: 'Soslu Makarna', en: 'Pasta with Sauce', c: 320 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 80 }
  },
  {
    date: '2026-01-13',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Tavuk Çorba', en: 'Chicken Soup', c: 120 },
    main: { tr: 'Etli Kuru Fasulye', en: 'White Bean Stew with Meat', c: 410 },
    veg: { tr: 'Fırın Karnabahar', en: 'Baked Cauliflower', c: 170 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 300 },
    extra: { tr: 'Turşu', en: 'Pickles', c: 30 }
  },
  {
    date: '2026-01-14',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Domates Çorba', en: 'Tomato Soup', c: 100 },
    main: { tr: 'Garnitürlü Izgara Köfte', en: 'Grilled Meatballs with Garnish', c: 480 },
    veg: { tr: 'Şakşuka', en: 'Shakshuka', c: 320 },
    side: { tr: 'Spagetti', en: 'Spaghetti', c: 320 },
    extra: { tr: 'Ayran', en: 'Ayran (Yogurt Drink)', c: 115 }
  },
  {
    date: '2026-01-15',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Toyga Çorba', en: 'Toyga Soup', c: 135 },
    main: { tr: 'Etli Türlü', en: 'Mixed Vegetable Stew with Meat', c: 450 },
    veg: { tr: 'Etsiz Türlü', en: 'Meatless Mixed Vegetable Stew', c: 320 },
    side: { tr: 'Meyhane Pilavı', en: 'Bulgur Pilaf with Vegetables', c: 320 },
    extra: { tr: 'Kalburabastı', en: 'Kalburabasti Dessert', c: 320 }
  },
  {
    date: '2026-01-16',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 130 },
    main: { tr: 'Tas Kebabı', en: 'Bowl Kebab (Tas Kebab)', c: 470 },
    veg: { tr: 'Kabak Kalye', en: 'Zucchini Stew', c: 220 },
    side: { tr: 'Börek', en: 'Pastry (Börek)', c: 380 },
    extra: { tr: 'Haydari', en: 'Haydari (Yogurt Dip)', c: 120 }
  },

  // 4. Hafta
  {
    date: '2026-01-19',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 130 },
    main: { tr: 'Püreli Rosto Köfte', en: 'Roast Meatballs with Puree', c: 510 },
    veg: { tr: 'Ispanak Yemeği', en: 'Spinach Dish', c: 280 },
    side: { tr: 'Napoliten Soslu Makarna', en: 'Pasta with Neapolitan Sauce', c: 300 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 80 }
  },
  {
    date: '2026-01-20',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Arabaşı Çorba', en: 'Arabasi Soup', c: 150 },
    main: { tr: 'Etli Nohut', en: 'Chickpea Stew with Meat', c: 430 },
    veg: { tr: 'Nohut Yemeği (Etsiz)', en: 'Chickpea Stew (Meatless)', c: 350 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 300 },
    extra: { tr: 'Mevsim Salata', en: 'Seasonal Salad', c: 60 }
  },
  {
    date: '2026-01-21',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Yayla Çorba', en: 'Yayla (Yogurt) Soup', c: 135 },
    main: { tr: 'Orman Kebabı', en: 'Forest Kebab', c: 425 },
    veg: { tr: 'Bezelye Yemeği', en: 'Peas Dish', c: 260 },
    side: { tr: 'Peynirli Börek', en: 'Cheese Pastry', c: 380 },
    extra: { tr: 'Browni', en: 'Brownie', c: 320 }
  },
  {
    date: '2026-01-22',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Mengen Çorba', en: 'Mengen Soup', c: 120 },
    main: { tr: 'Tavuk Tantuni', en: 'Chicken Tantuni', c: 400 },
    veg: { tr: 'Beşamel Soslu Brokoli', en: 'Broccoli with Bechamel Sauce', c: 280 },
    side: { tr: 'Nohutlu Pirinç Pilavı', en: 'Rice Pilaf with Chickpeas', c: 320 },
    extra: { tr: 'Ayran', en: 'Ayran (Yogurt Drink)', c: 115 }
  },
  {
    date: '2026-01-23',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Cennet Çorba', en: 'Paradise (Cennet) Soup', c: 140 },
    main: { tr: 'Karnıyarık', en: 'Split Eggplant with Meat (Karnıyarık)', c: 480 },
    veg: { tr: 'İmam Bayıldı', en: 'Stuffed Split Eggplant (Imam Bayildi)', c: 330 },
    side: { tr: 'Bulgur Pilavı', en: 'Bulgur Pilaf', c: 290 },
    extra: { tr: 'Cacık', en: 'Tzatziki', c: 110 }
  },

  // 5. Hafta
  {
    date: '2026-01-26',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Şehriye Çorba', en: 'Vermicelli Soup', c: 100 },
    main: { tr: 'Garnitürlü Tavuk Sarma', en: 'Stuffed Chicken Roll with Garnish', c: 480 },
    veg: { tr: 'Kabak Mücver', en: 'Zucchini Fritters', c: 220 },
    side: { tr: 'Garnitürlü Pirinç Pilavı', en: 'Rice Pilaf with Garnish', c: 330 },
    extra: { tr: 'Ayran', en: 'Ayran (Yogurt Drink)', c: 115 }
  },
  {
    date: '2026-01-27',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Köy Çorba', en: 'Village Soup', c: 130 },
    main: { tr: 'Bahçıvan Kebabı', en: 'Gardener\'s Kebab', c: 430 },
    veg: { tr: 'Ispanak Graten', en: 'Spinach Gratin', c: 300 },
    side: { tr: 'Kuskus Pilavı', en: 'Couscous Pilaf', c: 310 },
    extra: { tr: 'Trileçe', en: 'Tres Leches Cake', c: 250 }
  },
  {
    date: '2026-01-28',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Süzme Mercimek Çorba', en: 'Strained Lentil Soup', c: 130 },
    main: { tr: 'Terbiyeli Köfte', en: 'Meatballs in Sour Sauce', c: 420 },
    veg: { tr: 'Sebze Buketi', en: 'Vegetable Bouquet', c: 200 },
    side: { tr: 'Börek', en: 'Pastry (Börek)', c: 380 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 80 }
  },
  {
    date: '2026-01-29',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Tavuk Çorba', en: 'Chicken Soup', c: 120 },
    main: { tr: 'Etli Kuru Fasulye', en: 'White Bean Stew with Meat', c: 410 },
    veg: { tr: 'Etsiz Kuru Fasulye', en: 'Meatless White Bean Stew', c: 350 },
    side: { tr: 'Arpa Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 300 },
    extra: { tr: 'Karışık Turşu', en: 'Mixed Pickles', c: 30 }
  },
  {
    date: '2026-01-30',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Şafak Çorba', en: 'Safak Soup', c: 100 },
    main: { tr: 'Garnitürlü Cordon Blue', en: 'Cordon Bleu with Garnish', c: 510 },
    veg: { tr: 'Zeytinyağlı Pırasa', en: 'Leeks in Olive Oil', c: 250 },
    side: { tr: 'Soslu Makarna', en: 'Pasta with Sauce', c: 320 },
    extra: { tr: 'Karalahana Havuç Salata', en: 'Kale and Carrot Salad', c: 110 }
  },

  // --- 2026 MAYIS MENÜSÜ (MARJİNAL YEMEK HİZMETLERİ) ---
  
  // 1. Hafta
  { 
    date: '2026-05-04', 
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Zerdeçallı Mercimek Çorbası', en: 'Turmeric Lentil Soup', c: 178 },
    main: { tr: 'Fırında Piliç', en: 'Baked Chicken', c: 754 },
    veg: { tr: 'İmam Bayıldı', en: 'Stuffed Eggplant', c: 200 },
    side: { tr: 'Mısırlı Bulgur Pilavı', en: 'Bulgur Pilaf with Corn', c: 302 },
    extra: { tr: 'Salata & Ayran', en: 'Salad & Ayran', c: 210 } 
  },
  { 
    date: '2026-05-05', 
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Alaca Çorba', en: 'Alaca Soup', c: 175 },
    main: { tr: 'Kıymalı Taze Fasulye', en: 'Green Beans with Minced Meat', c: 289 },
    veg: { tr: 'Beşamel Soslu Patates', en: 'Potatoes with Béchamel Sauce', c: 396 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 341 },
    extra: { tr: 'Meyveli Yaş Pasta', en: 'Fruit Cake', c: 250 } 
  },
  { 
    date: '2026-05-06', 
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Cennet Çorbası', en: 'Cennet Soup', c: 105 },
    main: { tr: 'İzmir Köfte', en: 'Izmir Meatballs', c: 785 },
    veg: { tr: 'Zeytinyağlı Biber Dolma', en: 'Stuffed Peppers', c: 100 },
    side: { tr: 'Yoğurtlu Makarna', en: 'Pasta with Yogurt', c: 392 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 200 } 
  },
  { 
    date: '2026-05-07', 
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Ezogelin Çorbası', en: 'Ezogelin Soup', c: 186 },
    main: { tr: 'Kıymalı Patlıcan Musakka', en: 'Eggplant Moussaka', c: 368 },
    veg: { tr: 'Karışık Kızartma', en: 'Mixed Fried Vegetables', c: 436 },
    side: { tr: 'Nohutlu Pirinç Pilavı', en: 'Rice Pilaf with Chickpeas', c: 376 },
    extra: { tr: 'Yoğurt', en: 'Yogurt', c: 136 } 
  },
  { 
    date: '2026-05-08', 
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Kremalı Mantar Çorbası', en: 'Cream of Mushroom Soup', c: 231 },
    main: { tr: 'Tas Kebabı', en: 'Tas Kebab', c: 785 },
    veg: { tr: 'Zeytinyağlı Barbunya', en: 'Pinto Beans in Olive Oil', c: 190 },
    side: { tr: 'Saçaklı Pilav', en: 'Pilaf with Orzo', c: 302 },
    extra: { tr: 'Revani', en: 'Revani Dessert', c: 350 } 
  },

  // 2. Hafta
  { 
    date: '2026-05-11', 
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Sebze Çorbası', en: 'Vegetable Soup', c: 265 },
    main: { tr: 'Kadınbudu Köfte & Patates', en: 'Kadınbudu Meatballs & Potatoes', c: 363 },
    veg: { tr: 'Mantar Sote', en: 'Sauteed Mushrooms', c: 280 },
    side: { tr: 'Soslu Spagetti', en: 'Spaghetti with Sauce', c: 290 },
    extra: { tr: 'Salata', en: 'Salad', c: 135 } 
  },
  { 
    date: '2026-05-12', 
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Arabaşı Çorbası', en: 'Arabaşı Soup', c: 308 },
    main: { tr: 'Etli Patates Tava', en: 'Potato Pan with Meat', c: 430 },
    veg: { tr: 'Beşamel Soslu Karnabahar', en: 'Cauliflower with Béchamel Sauce', c: 536 },
    side: { tr: 'Arpa Şehriye Pilavı', en: 'Orzo Pilaf', c: 341 },
    extra: { tr: 'Kıbrıs Tatlısı', en: 'Cyprus Dessert', c: 350 } 
  },
  { 
    date: '2026-05-13', 
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Mercimek Çorbası', en: 'Lentil Soup', c: 178 },
    main: { tr: 'Patlıcan Kebap', en: 'Eggplant Kebab', c: 586 },
    veg: { tr: 'Zeytinyağlı Bezelye', en: 'Peas in Olive Oil', c: 328 },
    side: { tr: 'Bulgur Pilavı', en: 'Bulgur Pilaf', c: 296 },
    extra: { tr: 'Cacık', en: 'Tzatziki', c: 114 } 
  },
  { 
    date: '2026-05-14', 
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Şehriye Çorbası', en: 'Vermicelli Soup', c: 190 },
    main: { tr: 'Etli Kuru Fasulye', en: 'White Bean Stew with Meat', c: 430 },
    veg: { tr: 'Zeytinyağlı Kereviz', en: 'Celery in Olive Oil', c: 345 },
    side: { tr: 'Pırlanta Pilavı', en: 'Pırlanta Pilaf', c: 315 },
    extra: { tr: 'Şekerpare', en: 'Şekerpare Dessert', c: 375 } 
  },
  { 
    date: '2026-05-15', 
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Tarhana Çorbası', en: 'Tarhana Soup', c: 196 },
    main: { tr: 'Sebzeli Tavuk Sote', en: 'Chicken Saute with Vegetables', c: 658 },
    veg: { tr: 'Yaz Kızartması', en: 'Summer Fries', c: 424 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 341 },
    extra: { tr: 'Ayran', en: 'Ayran', c: 75 } 
  },

  // 4. Hafta
  { 
    date: '2026-05-18', 
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Yayla Çorbası', en: 'Yayla Soup', c: 169 },
    main: { tr: 'Orman Kebabı', en: 'Forest Kebab', c: 782 },
    veg: { tr: 'Zeytinyağlı Taze Fasulye', en: 'Green Beans in Olive Oil', c: 167 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 341 },
    extra: { tr: 'Puding', en: 'Pudding', c: 295 } 
  },
  // 19 Mayıs Salı - Resmi Tatil
  { 
    date: '2026-05-20', 
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Zerdeçallı Mercimek Çorbası', en: 'Turmeric Lentil Soup', c: 179 },
    main: { tr: 'Fırın Tavuk & Salata', en: 'Baked Chicken & Salad', c: 762 },
    veg: { tr: 'Şakşuka', en: 'Shakshuka', c: 365 },
    side: { tr: 'Saçaklı Pilav', en: 'Pilaf with Orzo', c: 302 },
    extra: { tr: 'Ayran', en: 'Ayran', c: 75 } 
  },
  { 
    date: '2026-05-21', 
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Ezogelin Çorbası', en: 'Ezogelin Soup', c: 186 },
    main: { tr: 'Patates Oturtma', en: 'Potato Oturtma', c: 430 },
    veg: { tr: 'Zeytinyağlı Barbunya', en: 'Pinto Beans in Olive Oil', c: 190 },
    side: { tr: 'Yoğurtlu Makarna', en: 'Pasta with Yogurt', c: 392 },
    extra: { tr: 'Baklava', en: 'Baklava', c: 425 } 
  },
  { 
    date: '2026-05-22', 
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Soğuk Çorba', en: 'Cold Soup', c: 157 },
    main: { tr: 'Fırında Sebzeli Köfte', en: 'Baked Meatballs with Vegetables', c: 597 },
    veg: { tr: 'Sebze Türlü', en: 'Mixed Vegetable Stew', c: 180 },
    side: { tr: 'Mısırlı Pirinç Pilavı', en: 'Rice Pilaf with Corn', c: 350 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 105 } 
  },
  // 25-29 Mayıs - Resmi Tatil

  // --- 2026 HAZİRAN MENÜSÜ ---
  
  // 1. Hafta
  { 
    date: '2026-06-01', 
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 130 },
    main: { tr: 'İçli Köfte / Söğüş', en: 'Kibbeh / Cold Cuts', c: 400 },
    veg: { tr: 'Karışık Kızartma', en: 'Mixed Fried Vegetables', c: 280 },
    side: { tr: 'Soslu Spagetti', en: 'Spaghetti with Sauce', c: 260 },
    extra: { tr: 'Ayran', en: 'Ayran', c: 50 } 
  },
  { 
    date: '2026-06-02', 
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Ayran Aşı', en: 'Cold Yogurt Soup', c: 110 },
    main: { tr: 'Karnıyarık', en: 'Stuffed Eggplant', c: 270 },
    veg: { tr: 'Sebze Türlü', en: 'Vegetable Stew', c: 150 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 320 },
    extra: { tr: 'Şekerpare', en: 'Şekerpare Dessert', c: 350 } 
  },
  { 
    date: '2026-06-03', 
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 130 },
    main: { tr: 'Çardak Kebabı', en: 'Çardak Kebab', c: 350 },
    veg: { tr: 'Beşamel Soslu Karnabahar', en: 'Cauliflower with Béchamel', c: 220 },
    side: { tr: 'Sebzeli Erişte', en: 'Noodles with Vegetables', c: 250 },
    extra: { tr: 'Salata', en: 'Salad', c: 50 } 
  },
  { 
    date: '2026-06-04', 
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Kremalı Mantar Çorba', en: 'Cream of Mushroom Soup', c: 180 },
    main: { tr: 'Etli Nohut', en: 'Chickpeas with Meat', c: 300 },
    veg: { tr: 'Zeytinyağlı Kereviz', en: 'Celery in Olive Oil', c: 180 },
    side: { tr: 'Saçaklı Pilav', en: 'Pilaf with Orzo', c: 330 },
    extra: { tr: 'Yaş Pasta', en: 'Cake', c: 300 } 
  },
  { 
    date: '2026-06-05', 
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Domates Çorba', en: 'Tomato Soup', c: 120 },
    main: { tr: 'Fırın Tavuk / Mevsim Salata', en: 'Baked Chicken / Seasonal Salad', c: 300 },
    veg: { tr: 'Zeytinyağlı Bezelye', en: 'Peas in Olive Oil', c: 200 },
    side: { tr: 'Yoğurtlu Makarna', en: 'Pasta with Yogurt', c: 250 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 60 } 
  },

  // 2. Hafta
  { 
    date: '2026-06-08', 
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 130 },
    main: { tr: 'Patlıcan Kebabı', en: 'Eggplant Kebab', c: 320 },
    veg: { tr: 'Mantar Sote', en: 'Sautéed Mushrooms', c: 150 },
    side: { tr: 'Avşar Pilavı', en: 'Avşar Pilaf', c: 320 },
    extra: { tr: 'Yoğurt', en: 'Yogurt', c: 60 } 
  },
  { 
    date: '2026-06-09', 
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Ayran Aşı', en: 'Cold Yogurt Soup', c: 110 },
    main: { tr: 'Kıymalı Biber Dolma', en: 'Stuffed Peppers with Meat', c: 270 },
    veg: { tr: 'Zeytinyağlı Taze Fasülye', en: 'Green Beans in Olive Oil', c: 200 },
    side: { tr: 'Patatesli Çatal Börek', en: 'Potato Pastry', c: 280 },
    extra: { tr: 'Tulumba', en: 'Tulumba Dessert', c: 300 } 
  },
  { 
    date: '2026-06-10', 
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Zerdeçallı Mercimek Çorba', en: 'Turmeric Lentil Soup', c: 130 },
    main: { tr: 'İzmir Köfte', en: 'Izmir Meatballs', c: 320 },
    veg: { tr: 'Sebze Graten', en: 'Vegetable Gratin', c: 220 },
    side: { tr: 'Soslu Makarna', en: 'Pasta with Sauce', c: 260 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 60 } 
  },
  { 
    date: '2026-06-11', 
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Alaca Çorba', en: 'Alaca Soup', c: 140 },
    main: { tr: 'Etli Kuru Fasülye', en: 'White Beans with Meat', c: 350 },
    veg: { tr: 'İmam Bayıldı', en: 'Stuffed Eggplant', c: 230 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 320 },
    extra: { tr: 'Kıbrıs Tatlısı', en: 'Cyprus Dessert', c: 290 } 
  },
  { 
    date: '2026-06-12', 
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Sebze Çorba', en: 'Vegetable Soup', c: 180 },
    main: { tr: 'Mantarlı Tavuk Sote', en: 'Chicken Sauté with Mushrooms', c: 300 },
    veg: { tr: 'Şakşuka', en: 'Shakshuka', c: 280 },
    side: { tr: 'Saçaklı Pilav', en: 'Pilaf with Orzo', c: 330 },
    extra: { tr: 'Salata', en: 'Salad', c: 50 } 
  },

  // --- 2026 EYLÜL MENÜSÜ ---
  
  // 1. Hafta
  {
    date: '2026-09-01',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Tel Şehriye Çorba', en: 'Vermicelli Soup', c: 152 },
    main: { tr: 'Karnıyarık', en: 'Split Eggplant with Minced Meat (Karnıyarık)', c: 285 },
    veg: { tr: 'Karışık Kızartma', en: 'Mixed Fried Vegetables', c: 385 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 308 },
    extra: { tr: 'Cacık', en: 'Tzatziki', c: 82 }
  },
  {
    date: '2026-09-02',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Arabaşı Çorba', en: 'Arabasi Soup', c: 144 },
    main: { tr: 'Etli Kuru Fasulye', en: 'White Bean Stew with Meat', c: 292 },
    veg: { tr: 'Fırın Karnabahar', en: 'Baked Cauliflower', c: 245 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Mevsim Salata', en: 'Seasonal Salad', c: 46 }
  },
  {
    date: '2026-09-03',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Ayranaşı Çorba', en: 'Cold Yogurt Soup (Ayran Aşı)', c: 134 },
    main: { tr: 'Tavuk Sote', en: 'Sauteed Chicken', c: 410 },
    veg: { tr: 'Sebze Buketi', en: 'Vegetable Bouquet', c: 180 },
    side: { tr: 'Soslu Makarna', en: 'Pasta with Sauce', c: 300 },
    extra: { tr: 'Velvet Kek', en: 'Red Velvet Cake', c: 340 }
  },
  {
    date: '2026-09-04',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 108 },
    main: { tr: 'Et Tantuni', en: 'Meat Tantuni', c: 267 },
    veg: { tr: 'Beşamel Soslu Brokoli', en: 'Broccoli with Bechamel Sauce', c: 280 },
    side: { tr: 'Bulgur Pilavı', en: 'Bulgur Pilaf', c: 310 },
    extra: { tr: 'Profiterol', en: 'Profiterole', c: 357 }
  },

  // 2. Hafta
  {
    date: '2026-09-07',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 108 },
    main: { tr: 'Fırın Special But', en: 'Special Oven Baked Chicken Thigh', c: 330 },
    veg: { tr: 'Kabak Mücver', en: 'Zucchini Fritters', c: 300 },
    side: { tr: 'Tel Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Vermicelli', c: 300 },
    extra: { tr: 'Mevsim Salata', en: 'Seasonal Salad', c: 46 }
  },
  {
    date: '2026-09-08',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Soğuk Çorba', en: 'Cold Soup', c: 126 },
    main: { tr: 'Garnitürlü Fırın Köfte', en: 'Oven Meatballs with Garnish', c: 420 },
    veg: { tr: 'Zeytinyağlı Bamya', en: 'Okra in Olive Oil', c: 150 },
    side: { tr: 'Soslu Makarna', en: 'Pasta with Sauce', c: 260 },
    extra: { tr: 'Karpuz', en: 'Watermelon', c: 45 }
  },
  {
    date: '2026-09-09',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Tel Şehriye Çorba', en: 'Vermicelli Soup', c: 152 },
    main: { tr: 'Etli Biber Dolma', en: 'Stuffed Peppers with Meat', c: 298 },
    veg: { tr: 'Şakşuka', en: 'Shakshuka', c: 280 },
    side: { tr: 'Peynirli Börek', en: 'Cheese Pastry (Börek)', c: 430 },
    extra: { tr: 'Şambali Tatlısı', en: 'Şambali Dessert', c: 300 }
  },
  {
    date: '2026-09-10',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Yayla Çorba', en: 'Yayla (Yogurt) Soup', c: 134 },
    main: { tr: 'Etli Nohut Yahni', en: 'Chickpea Stew with Meat', c: 427 },
    veg: { tr: 'Bezelye Yemeği', en: 'Peas Dish', c: 260 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Karışık Salata', en: 'Mixed Salad', c: 67 }
  },
  {
    date: '2026-09-11',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 90 },
    main: { tr: 'Tas Kebabı', en: 'Bowl Kebab (Tas Kebab)', c: 377 },
    veg: { tr: 'Patates Yemeği', en: 'Potato Dish', c: 252 },
    side: { tr: 'Bulgur Pilavı', en: 'Bulgur Pilaf', c: 220 },
    extra: { tr: 'Haydari', en: 'Haydari (Yogurt Dip)', c: 96 }
  },

  // 3. Hafta
  {
    date: '2026-09-14',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 108 },
    main: { tr: 'Tavuk Döner-Garnitür', en: 'Chicken Doner with Garnish', c: 286 },
    veg: { tr: 'Beşamel Soslu Ispanak', en: 'Spinach with Bechamel Sauce', c: 280 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 300 },
    extra: { tr: 'Ayran', en: 'Ayran (Yogurt Drink)', c: 80 }
  },
  {
    date: '2026-09-15',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 90 },
    main: { tr: 'Şehriyeli Güveç', en: 'Casserole with Vermicelli', c: 502 },
    veg: { tr: 'Kabak Mücver', en: 'Zucchini Fritters', c: 300 },
    side: { tr: 'Zeytinyağlı Orbit Fasulye', en: 'Orbit Beans in Olive Oil', c: 150 },
    extra: { tr: 'Tel Kadayıf', en: 'Shredded Wheat Dessert (Kadayıf)', c: 356 }
  },
  {
    date: '2026-09-16',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Tarhana Çorba', en: 'Tarhana Soup', c: 120 },
    main: { tr: 'İzmir Köfte', en: 'Izmir Meatballs', c: 350 },
    veg: { tr: 'Patates Borani', en: 'Potato Borani', c: 250 },
    side: { tr: 'Peynirli Makarna', en: 'Macaroni and Cheese', c: 230 },
    extra: { tr: 'Muz', en: 'Banana', c: 105 }
  },
  {
    date: '2026-09-17',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Sebze Çorba', en: 'Vegetable Soup', c: 88 },
    main: { tr: 'Etli Kuru Fasulye', en: 'White Bean Stew with Meat', c: 292 },
    veg: { tr: 'Sebze Buketi', en: 'Vegetable Bouquet', c: 180 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Cacık', en: 'Tzatziki', c: 82 }
  },
  {
    date: '2026-09-18',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Toyga Çorba', en: 'Toyga Soup', c: 128 },
    main: { tr: 'Orman Kebabı', en: 'Forest Kebab', c: 357 },
    veg: { tr: 'Fırın Sebze Sote', en: 'Oven Baked Sauteed Vegetables', c: 210 },
    side: { tr: 'Patatesli Börek', en: 'Potato Pastry (Börek)', c: 450 },
    extra: { tr: 'Ekler', en: 'Eclair', c: 239 }
  },

  // 4. Hafta
  {
    date: '2026-09-21',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 108 },
    main: { tr: 'Beşamel Soslu Garnitürlü Tavuk', en: 'Chicken with Garnish and Bechamel Sauce', c: 422 },
    veg: { tr: 'Zeytinyağlı Bamya', en: 'Okra in Olive Oil', c: 150 },
    side: { tr: 'Nohutlu Pirinç Pilavı', en: 'Rice Pilaf with Chickpeas', c: 310 },
    extra: { tr: 'Revani', en: 'Revani (Semolina Dessert)', c: 300 }
  },
  {
    date: '2026-09-22',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Tavuk Çorba', en: 'Chicken Soup', c: 144 },
    main: { tr: 'Patlıcan Musakka', en: 'Eggplant Moussaka', c: 285 },
    veg: { tr: 'Karışık Kızartma', en: 'Mixed Fried Vegetables', c: 385 },
    side: { tr: 'Avşar Pilavı', en: 'Avşar Pilaf', c: 367 },
    extra: { tr: 'Cacık', en: 'Tzatziki', c: 82 }
  },
  {
    date: '2026-09-23',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 90 },
    main: { tr: 'Püreli Rosto Köfte', en: 'Roast Meatballs with Puree', c: 367 },
    veg: { tr: 'Kabak Kalye', en: 'Zucchini Stew', c: 145 },
    side: { tr: 'Soslu Makarna', en: 'Pasta with Sauce', c: 260 },
    extra: { tr: 'Brownie', en: 'Brownie', c: 382 }
  },
  {
    date: '2026-09-24',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Sebze Çorba', en: 'Vegetable Soup', c: 88 },
    main: { tr: 'Etli Nohut Yahni', en: 'Chickpea Stew with Meat', c: 427 },
    veg: { tr: 'Beşamel Soslu Brokoli', en: 'Broccoli with Bechamel Sauce', c: 280 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Mevsim Salata', en: 'Seasonal Salad', c: 46 }
  },
  {
    date: '2026-09-25',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Köylü Çorba', en: 'Village Soup', c: 130 },
    main: { tr: 'Çiftlik Kebabı', en: 'Farm Kebab', c: 357 },
    veg: { tr: 'Bezelye Yemeği', en: 'Peas Dish', c: 260 },
    side: { tr: 'Gül Börek', en: 'Rose Pastry (Gül Börek)', c: 430 },
    extra: { tr: 'Şeftali', en: 'Peach', c: 69 }
  },

  // 5. Hafta
  {
    date: '2026-09-28',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Tarhana Çorba', en: 'Tarhana Soup', c: 120 },
    main: { tr: 'Piliç Fajita', en: 'Chicken Fajita', c: 430 },
    veg: { tr: 'Barbunya Pilaki', en: 'Kidney Beans in Olive Oil (Barbunya Pilaki)', c: 480 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Kıbrıs Tatlısı', en: 'Cyprus Dessert', c: 398 }
  },
  {
    date: '2026-09-29',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 108 },
    main: { tr: 'Etli Mantı', en: 'Manti (Turkish Dumplings) with Meat', c: 425 },
    veg: { tr: 'Karnabahar-Havuç Kızartma', en: 'Fried Cauliflower and Carrots', c: 350 },
    side: { tr: 'Zeytinyağlı Orbit Fasulye', en: 'Orbit Beans in Olive Oil', c: 150 },
    extra: { tr: 'Puding', en: 'Pudding', c: 253 }
  },
  {
    date: '2026-09-30',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Yayla Çorba', en: 'Yayla (Yogurt) Soup', c: 134 },
    main: { tr: 'Kayseri Köfte', en: 'Kayseri Meatballs', c: 315 },
    veg: { tr: 'Fırın Sebze Graten', en: 'Oven Baked Vegetable Gratin', c: 144 },
    side: { tr: 'Soslu Makarna', en: 'Pasta with Sauce', c: 260 },
    extra: { tr: 'Tiramisu', en: 'Tiramisu', c: 376 }
  },

  // --- 2026 EKİM MENÜSÜ ---
  
  // 1. Hafta
  {
    date: '2026-10-01',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Kremalı Sebze Çorba', en: 'Cream of Vegetable Soup', c: 88 },
    main: { tr: 'Etli Kuru Fasülye', en: 'White Bean Stew with Meat', c: 292 },
    veg: { tr: 'Beşamel Soslu Brokoli', en: 'Broccoli with Bechamel Sauce', c: 280 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Karışık Turşu', en: 'Mixed Pickles', c: 57 }
  },
  {
    date: '2026-10-02',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Yayla Çorba', en: 'Yayla (Yogurt) Soup', c: 134 },
    main: { tr: 'Hamburger Köfte + Fırın Patates', en: 'Hamburger Patty & Baked Potatoes', c: 600 },
    veg: { tr: 'Pırasa Yemeği', en: 'Leek Dish', c: 182 },
    side: { tr: 'Salçalı Makarna', en: 'Pasta with Tomato Paste', c: 300 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 150 }
  },

  // 2. Hafta
  {
    date: '2026-10-05',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Süzme Mercimek Çorba', en: 'Strained Lentil Soup', c: 108 },
    main: { tr: 'Piliç Roti', en: 'Roast Chicken', c: 330 },
    veg: { tr: 'Zeytinyağlı Taze Fasulye', en: 'Green Beans in Olive Oil', c: 130 },
    side: { tr: 'Garnitürlü Pirinç Pilavı', en: 'Rice Pilaf with Garnish', c: 330 },
    extra: { tr: 'Mevsim Salata', en: 'Seasonal Salad', c: 46 }
  },
  {
    date: '2026-10-06',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Tavuk Suyu Çorba', en: 'Chicken Broth Soup', c: 144 },
    main: { tr: 'Kıymalı Sebze Kebabı', en: 'Vegetable Kebab with Minced Meat', c: 282 },
    veg: { tr: 'Karışık Kızartma', en: 'Mixed Fried Vegetables', c: 385 },
    side: { tr: 'Erişteli Bulgur Pilavı', en: 'Bulgur Pilaf with Noodles', c: 285 },
    extra: { tr: 'Tarator', en: 'Tarator', c: 153 }
  },
  {
    date: '2026-10-07',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Kremalı Domates Çorba', en: 'Cream of Tomato Soup', c: 84 },
    main: { tr: 'Ekşili Köfte', en: 'Sour Meatballs', c: 327 },
    veg: { tr: 'Sebze Buketi', en: 'Vegetable Bouquet', c: 180 },
    side: { tr: 'Peynirli Börek', en: 'Cheese Pastry (Börek)', c: 430 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 60 }
  },
  {
    date: '2026-10-08',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Yoğurt Çorba', en: 'Yogurt Soup', c: 134 },
    main: { tr: 'Etli Nohut', en: 'Chickpea Stew with Meat', c: 427 },
    veg: { tr: 'Ispanak Borani', en: 'Spinach Borani', c: 210 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 300 },
    extra: { tr: 'Velvet Pasta', en: 'Velvet Cake', c: 340 }
  },
  {
    date: '2026-10-09',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 90 },
    main: { tr: 'Kıyma Sote', en: 'Minced Meat Saute', c: 530 },
    veg: { tr: 'Şakşuka', en: 'Shakshuka', c: 280 },
    side: { tr: 'Soslu Makarna', en: 'Pasta with Sauce', c: 300 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 150 }
  },

  // 3. Hafta
  {
    date: '2026-10-12',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Köylü Çorba', en: 'Village Soup', c: 130 },
    main: { tr: 'Piliç Fajita', en: 'Chicken Fajita', c: 430 },
    veg: { tr: 'Fırın Karnabahar', en: 'Baked Cauliflower', c: 245 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Mısırlı Salata', en: 'Corn Salad', c: 55 }
  },
  {
    date: '2026-10-13',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 90 },
    main: { tr: 'Fırın Patates Oturtma', en: 'Baked Potato Oturtma', c: 450 },
    veg: { tr: 'Patates Borani', en: 'Potato Borani', c: 250 },
    side: { tr: 'Napoliten Makarna', en: 'Neapolitan Pasta', c: 290 },
    extra: { tr: 'Triliçe', en: 'Tres Leches Cake', c: 195 }
  },
  {
    date: '2026-10-14',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Yayla Çorba', en: 'Yayla (Yogurt) Soup', c: 134 },
    main: { tr: 'İzmir Köfte', en: 'Izmir Meatballs', c: 350 },
    veg: { tr: 'Bezelye Yemeği', en: 'Peas Dish', c: 260 },
    side: { tr: 'Sebzeli Bulgur Pilavı', en: 'Bulgur Pilaf with Vegetables', c: 280 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 150 }
  },
  {
    date: '2026-10-15',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Zerdeçallı Mercimek Çorba', en: 'Turmeric Lentil Soup', c: 108 },
    main: { tr: 'Etli Kuru Fasülye', en: 'White Bean Stew with Meat', c: 292 },
    veg: { tr: 'Zeytinyağlı Brokoli', en: 'Broccoli in Olive Oil', c: 90 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 300 },
    extra: { tr: 'Pembe Sultan', en: 'Pembe Sultan (Beetroot Yogurt Dip)', c: 90 }
  },
  {
    date: '2026-10-16',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Kremalı Mısır Çorba', en: 'Cream of Corn Soup', c: 90 },
    main: { tr: 'Tas Kebabı', en: 'Bowl Kebab (Tas Kebab)', c: 377 },
    veg: { tr: 'Fırın Sebze', en: 'Baked Vegetables', c: 180 },
    side: { tr: 'Peynirli Börek', en: 'Cheese Pastry (Börek)', c: 430 },
    extra: { tr: 'Muz', en: 'Banana', c: 105 }
  },

  // 4. Hafta
  {
    date: '2026-10-19',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 108 },
    main: { tr: 'Fırın Tavuk Sarma', en: 'Baked Chicken Roll', c: 330 },
    veg: { tr: 'Zeytinyağlı Brokoli', en: 'Broccoli in Olive Oil', c: 90 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 300 },
    extra: { tr: 'Salata Bar', en: 'Salad Bar', c: 65 }
  },
  {
    date: '2026-10-20',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Arabaşı Çorba', en: 'Arabasi Soup', c: 130 },
    main: { tr: 'Kıymalı Bezelye', en: 'Peas with Minced Meat', c: 265 },
    veg: { tr: 'Ispanak Yemeği', en: 'Spinach Dish', c: 190 },
    side: { tr: 'Sebzeli Kuskus', en: 'Couscous with Vegetables', c: 305 },
    extra: { tr: 'Profiterol', en: 'Profiterole', c: 357 }
  },
  {
    date: '2026-10-21',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Yoğurt Çorba', en: 'Yogurt Soup', c: 134 },
    main: { tr: 'Püreli Köfte', en: 'Meatballs with Puree', c: 367 },
    veg: { tr: 'Fırın Karnabahar', en: 'Baked Cauliflower', c: 245 },
    side: { tr: 'Bulgur Pilavı', en: 'Bulgur Pilaf', c: 285 },
    extra: { tr: 'Nektari', en: 'Nectarine', c: 44 }
  },
  {
    date: '2026-10-22',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Sebze Çorba', en: 'Vegetable Soup', c: 88 },
    main: { tr: 'Hatay Usulü Tavuk Döner+Turşu', en: 'Hatay Style Chicken Doner & Pickles', c: 300 },
    veg: { tr: 'ZYT.Bamya', en: 'Okra in Olive Oil', c: 150 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 150 }
  },
  {
    date: '2026-10-23',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 90 },
    main: { tr: 'Etli Mantı', en: 'Manti (Turkish Dumplings) with Meat', c: 425 },
    veg: { tr: 'Patates Graten', en: 'Potato Gratin', c: 320 },
    side: { tr: 'ZYT.Orbit Fasülye', en: 'Orbit Beans in Olive Oil', c: 150 },
    extra: { tr: 'Browni', en: 'Brownie', c: 382 }
  },

  // 5. Hafta
  {
    date: '2026-10-26',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Süzme Mercimek Çorba', en: 'Strained Lentil Soup', c: 108 },
    main: { tr: 'Piliç Elbasan Tava', en: 'Chicken Elbasan Pan', c: 422 },
    veg: { tr: 'Beşamel Soslu Ispanak', en: 'Spinach with Bechamel Sauce', c: 280 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Mevsim Salata', en: 'Seasonal Salad', c: 46 }
  },
  {
    date: '2026-10-27',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Anadolu Çorba', en: 'Anatolian Soup', c: 128 },
    main: { tr: 'Şehriyeli Güveç', en: 'Casserole with Vermicelli', c: 502 },
    veg: { tr: 'Karışık Kızartma', en: 'Mixed Fried Vegetables', c: 385 },
    side: { tr: 'Gül Böreği', en: 'Rose Pastry (Gül Börek)', c: 430 },
    extra: { tr: 'Dilim Yaş Pasta', en: 'Slice of Cake', c: 380 }
  },
  {
    date: '2026-10-28',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Yayla Çorba', en: 'Yayla (Yogurt) Soup', c: 134 },
    main: { tr: 'Hamburger Köfte + Fırın Patates', en: 'Hamburger Patty & Baked Potatoes', c: 600 },
    veg: { tr: 'Pırasa Yemeği', en: 'Leek Dish', c: 182 },
    side: { tr: 'Salçalı Makarna', en: 'Pasta with Tomato Paste', c: 300 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 150 }
  },
  // 29 Ekim Resmi Tatil
  {
    date: '2026-10-30',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Tutmaç Çorba', en: 'Tutmac Soup', c: 128 },
    main: { tr: 'Kıymalı Sebze Kebabı', en: 'Vegetable Kebab with Minced Meat', c: 282 },
    veg: { tr: 'Zeytinyağlı Barbunya Pilaki', en: 'Pinto Beans in Olive Oil (Barbunya Pilaki)', c: 480 },
    side: { tr: 'Dom.Bulgur Pilavı', en: 'Tomato Bulgur Pilaf', c: 285 },
    extra: { tr: 'Haydari', en: 'Haydari (Yogurt Dip)', c: 96 }
  },

  // --- 2026 KASIM MENÜSÜ ---
  
  // 1. Hafta
  {
    date: '2026-11-02',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Süzme Mercimek Çorba', en: 'Strained Lentil Soup', c: 108 },
    main: { tr: 'Kıymalı Ispanak + Yoğurt', en: 'Minced Meat Spinach with Yogurt', c: 182 },
    veg: { tr: 'Fırın Türlü', en: 'Baked Mixed Vegetables', c: 177 },
    side: { tr: 'Soslu Makarna', en: 'Pasta with Sauce', c: 300 },
    extra: { tr: 'Tiramisu', en: 'Tiramisu', c: 440 }
  },
  {
    date: '2026-11-03',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Tavuk Suyu Çorba', en: 'Chicken Broth Soup', c: 144 },
    main: { tr: 'Etli Nohut', en: 'Chickpea Stew with Meat', c: 427 },
    veg: { tr: 'Karışık Kızartma', en: 'Mixed Fried Vegetables', c: 385 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Salata Bar', en: 'Salad Bar', c: 90 }
  },
  {
    date: '2026-11-04',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Yayla Çorba', en: 'Yayla (Yogurt) Soup', c: 100 },
    main: { tr: 'Püreli Köfte', en: 'Meatballs with Puree', c: 367 },
    veg: { tr: 'Patates Borani', en: 'Potato Borani', c: 250 },
    side: { tr: 'Sebzeli Bulgur Pilavı', en: 'Bulgur Pilaf with Vegetables', c: 280 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 55 }
  },
  {
    date: '2026-11-05',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 90 },
    main: { tr: 'Tavuk Döner + Turşu', en: 'Chicken Doner with Pickles', c: 280 },
    veg: { tr: 'Sebze Mix', en: 'Mixed Vegetables', c: 180 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 104 }
  },
  {
    date: '2026-11-06',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Kremalı Domates Çorba', en: 'Cream of Tomato Soup', c: 63 },
    main: { tr: 'Orman Kebabı', en: 'Forest Kebab', c: 357 },
    veg: { tr: 'Beşamel Soslu Ispanak', en: 'Spinach with Bechamel Sauce', c: 280 },
    side: { tr: 'Peynirli Börek', en: 'Cheese Pastry (Börek)', c: 430 },
    extra: { tr: 'Şekerpare', en: 'Şekerpare Dessert', c: 283 }
  },

  // 2. Hafta
  {
    date: '2026-11-09',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Yoğurt Çorba', en: 'Yogurt Soup', c: 100 },
    main: { tr: 'Kıyma Sote', en: 'Minced Meat Saute', c: 530 },
    veg: { tr: 'Fırın Soslu Brokoli', en: 'Baked Broccoli with Sauce', c: 90 },
    side: { tr: 'Mısırlı Pirinç Pilavı', en: 'Rice Pilaf with Corn', c: 310 },
    extra: { tr: 'Haydari', en: 'Haydari (Yogurt Dip)', c: 150 }
  },
  {
    date: '2026-11-10',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 90 },
    main: { tr: 'Etli Kuru Fasülye', en: 'White Bean Stew with Meat', c: 292 },
    veg: { tr: 'Şakşuka', en: 'Shakshuka', c: 385 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Ekler Pasta', en: 'Eclair', c: 239 }
  },
  {
    date: '2026-11-11',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Köylü Çorba', en: 'Village Soup', c: 120 },
    main: { tr: 'Fırın Tavuk Pirzola', en: 'Baked Chicken Cutlet', c: 250 },
    veg: { tr: 'Pırasa Yemeği', en: 'Leek Dish', c: 182 },
    side: { tr: 'Erişteli Bulgur Pilavı', en: 'Bulgur Pilaf with Noodles', c: 285 },
    extra: { tr: 'Salata Bar', en: 'Salad Bar', c: 90 }
  },
  {
    date: '2026-11-12',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Domates Çorba', en: 'Tomato Soup', c: 63 },
    main: { tr: 'Hamburger Köfte + Fırın Patates', en: 'Hamburger Patty & Baked Potatoes', c: 600 },
    veg: { tr: 'Kabak Sandal', en: 'Zucchini Boats', c: 160 },
    side: { tr: 'Napoliten Makarna', en: 'Neapolitan Pasta', c: 290 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 104 }
  },
  {
    date: '2026-11-13',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Yayla Çorba', en: 'Yayla (Yogurt) Soup', c: 100 },
    main: { tr: 'Tas Kebabı', en: 'Bowl Kebab (Tas Kebab)', c: 377 },
    veg: { tr: 'Fırın Karnabahar', en: 'Baked Cauliflower', c: 245 },
    side: { tr: 'Kalem Börek', en: 'Cigar Pastry (Kalem Börek)', c: 410 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 55 }
  },

  // 3. Hafta
  {
    date: '2026-11-16',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Zerdeçallı Mercimek Çorba', en: 'Turmeric Lentil Soup', c: 108 },
    main: { tr: 'Etli Mantı + Yoğurt', en: 'Manti (Turkish Dumplings) with Meat & Yogurt', c: 425 },
    veg: { tr: 'Sebze Mix', en: 'Mixed Vegetables', c: 180 },
    side: { tr: 'Zeytinyağlı Barbunya Pilaki', en: 'Pinto Beans in Olive Oil (Barbunya Pilaki)', c: 580 },
    extra: { tr: 'Rulo Pasta', en: 'Swiss Roll Cake', c: 300 }
  },
  {
    date: '2026-11-17',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Köylü Çorba', en: 'Village Soup', c: 120 },
    main: { tr: 'Hasanpaşa Köfte', en: 'Hasanpasa Meatballs', c: 367 },
    veg: { tr: 'Bezelye Yemeği', en: 'Peas Dish', c: 260 },
    side: { tr: 'Spagetti', en: 'Spaghetti', c: 300 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 55 }
  },
  {
    date: '2026-11-18',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Yoğurt Çorba', en: 'Yogurt Soup', c: 100 },
    main: { tr: 'Etli Nohut', en: 'Chickpea Stew with Meat', c: 427 },
    veg: { tr: 'Şakşuka', en: 'Shakshuka', c: 385 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 300 },
    extra: { tr: 'Profiterol', en: 'Profiterole', c: 238 }
  },
  {
    date: '2026-11-19',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 90 },
    main: { tr: 'Piliç Topkapı', en: 'Chicken Topkapi', c: 368 },
    veg: { tr: 'Ispanak Yemeği', en: 'Spinach Dish', c: 190 },
    side: { tr: 'Peynirli / Patatesli Börek', en: 'Cheese / Potato Pastry (Börek)', c: 430 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 104 }
  },
  {
    date: '2026-11-20',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Tarhana Çorba', en: 'Tarhana Soup', c: 90 },
    main: { tr: 'Bahçıvan Kebabı', en: 'Gardener\'s Kebab', c: 355 },
    veg: { tr: 'Karnabahar Kızartma', en: 'Fried Cauliflower', c: 300 },
    side: { tr: 'Bulgur Pilavı', en: 'Bulgur Pilaf', c: 300 },
    extra: { tr: 'Salata Bar', en: 'Salad Bar', c: 90 }
  },

  // 4. Hafta
  {
    date: '2026-11-23',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Arapaşı Çorba', en: 'Arabasi Soup', c: 144 },
    main: { tr: 'Şehriyeli Güveç', en: 'Casserole with Vermicelli', c: 502 },
    veg: { tr: 'Beşamel Soslu Brokoli', en: 'Broccoli with Bechamel Sauce', c: 280 },
    side: { tr: 'Kalem Börek', en: 'Cigar Pastry (Kalem Börek)', c: 410 },
    extra: { tr: 'Pembe Sultan', en: 'Pembe Sultan (Beetroot Yogurt Dip)', c: 153 }
  },
  {
    date: '2026-11-24',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 90 },
    main: { tr: 'Patates Oturtma', en: 'Potato Oturtma', c: 450 },
    veg: { tr: 'Kabak Kalye', en: 'Zucchini Stew', c: 160 },
    side: { tr: 'Penne Makarna', en: 'Penne Pasta', c: 300 },
    extra: { tr: 'Triliçe', en: 'Tres Leches Cake', c: 195 }
  },
  {
    date: '2026-11-25',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Şehriye Çorba', en: 'Vermicelli Soup', c: 80 },
    main: { tr: 'Ekşili Köfte', en: 'Sour Meatballs', c: 327 },
    veg: { tr: 'Mercimek Köfte', en: 'Lentil Meatballs (Mercimek Köftesi)', c: 210 },
    side: { tr: 'Nohutlu Pirinç Pilavı', en: 'Rice Pilaf with Chickpeas', c: 415 },
    extra: { tr: 'Salata Bar', en: 'Salad Bar', c: 90 }
  },
  {
    date: '2026-11-26',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 108 },
    main: { tr: 'Tavuk Tantuni + Söğüş', en: 'Chicken Tantuni & Cold Cuts', c: 240 },
    veg: { tr: 'Yeşil Mercimek', en: 'Green Lentil Stew', c: 80 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 300 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 55 }
  },
  {
    date: '2026-11-27',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Kesme Çorba', en: 'Kesme Soup', c: 96 },
    main: { tr: 'Cordon Bleu + Garnitür', en: 'Cordon Bleu with Garnish', c: 504 },
    veg: { tr: 'Şakşuka', en: 'Shakshuka', c: 385 },
    side: { tr: 'Meyhane Pilavı', en: 'Bulgur Pilaf with Vegetables', c: 300 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 104 }
  },

  // 5. Hafta
  {
    date: '2026-11-30',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Süzme Mercimek Çorba', en: 'Strained Lentil Soup', c: 108 },
    main: { tr: 'Çiftlik Kebabı', en: 'Farm Kebab', c: 355 },
    veg: { tr: 'Fırın Sebze Sote', en: 'Oven Baked Sauteed Vegetables', c: 180 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 300 },
    extra: { tr: 'Kalburabastı', en: 'Kalburabasti Dessert', c: 300 }
  },

  // --- 2026 ARALIK MENÜSÜ ---

  // 1. Hafta
  {
    date: '2026-12-01',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Domates Çorba', en: 'Tomato Soup', c: 63 },
    main: { tr: 'Garnitürlü Fırın Tavuk', en: 'Baked Chicken with Garnish', c: 330 },
    veg: { tr: 'Zeytinyağlı Pırasa', en: 'Leeks in Olive Oil', c: 182 },
    side: { tr: 'Soslu Makarna', en: 'Pasta with Sauce', c: 300 },
    extra: { tr: 'Salata Bar', en: 'Salad Bar', c: 90 }
  },
  {
    date: '2026-12-02',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 81 },
    main: { tr: 'Püreli Köfte', en: 'Meatballs with Puree', c: 367 },
    veg: { tr: 'Sebze Buketi', en: 'Vegetable Bouquet', c: 180 },
    side: { tr: 'Erişte Kavurma', en: 'Sauteed Noodles', c: 525 },
    extra: { tr: 'Ayran', en: 'Ayran (Yogurt Drink)', c: 80 }
  },
  {
    date: '2026-12-03',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Yoğurt Çorba', en: 'Yogurt Soup', c: 100 },
    main: { tr: 'Etli Nohut', en: 'Chickpea Stew with Meat', c: 427 },
    veg: { tr: 'Ispanak Borani', en: 'Spinach Borani', c: 280 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 367 },
    extra: { tr: 'Velvet Pasta', en: 'Velvet Cake', c: 380 }
  },
  {
    date: '2026-12-04',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 67 },
    main: { tr: 'Karnıyarık', en: 'Split Eggplant with Minced Meat (Karnıyarık)', c: 285 },
    veg: { tr: 'Fırın Türlü', en: 'Baked Mixed Vegetables', c: 177 },
    side: { tr: 'Bulgur Pilavı', en: 'Bulgur Pilaf', c: 285 },
    extra: { tr: 'Cacık', en: 'Tzatziki', c: 82 }
  },

  // 2. Hafta
  {
    date: '2026-12-07',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Köylü Çorba', en: 'Village Soup', c: 120 },
    main: { tr: 'Piliç Fajita', en: 'Chicken Fajita', c: 422 },
    veg: { tr: 'Fırın Karnabahar', en: 'Baked Cauliflower', c: 245 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 367 },
    extra: { tr: 'Salata Bar', en: 'Salad Bar', c: 90 }
  },
  {
    date: '2026-12-08',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 67 },
    main: { tr: 'Fırın Patates Oturtma', en: 'Baked Potato Oturtma', c: 450 },
    veg: { tr: 'Zeytinyağlı Pırasa', en: 'Leeks in Olive Oil', c: 182 },
    side: { tr: 'Napoliten Makarna', en: 'Neapolitan Pasta', c: 300 },
    extra: { tr: 'Tiramisu', en: 'Tiramisu', c: 440 }
  },
  {
    date: '2026-12-09',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Yayla Çorba', en: 'Yayla (Yogurt) Soup', c: 100 },
    main: { tr: 'İzmir Köfte', en: 'Izmir Meatballs', c: 350 },
    veg: { tr: 'Bezelye Yemeği', en: 'Peas Dish', c: 260 },
    side: { tr: 'Sebzeli Bulgur Pilavı', en: 'Bulgur Pilaf with Vegetables', c: 285 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 104 }
  },
  {
    date: '2026-12-10',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Zerdeçallı Mercimek Çorba', en: 'Turmeric Lentil Soup', c: 81 },
    main: { tr: 'Etli Kuru Fasülye', en: 'White Bean Stew with Meat', c: 292 },
    veg: { tr: 'Zeytinyağlı Brokoli', en: 'Broccoli in Olive Oil', c: 90 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 367 },
    extra: { tr: 'Supangle', en: 'Supangle (Chocolate Pudding)', c: 286 }
  },
  {
    date: '2026-12-11',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Toyga Çorba', en: 'Toyga Soup', c: 96 },
    main: { tr: 'Bahçıvan Kebabı', en: 'Gardener\'s Kebab', c: 357 },
    veg: { tr: 'Ispanak Borani', en: 'Spinach Borani', c: 280 },
    side: { tr: 'Peynirli Börek', en: 'Cheese Pastry (Börek)', c: 324 },
    extra: { tr: 'Meyve', en: 'Fruit', c: 55 }
  },

  // 3. Hafta
  {
    date: '2026-12-14',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 81 },
    main: { tr: 'Fırın Tavuk Baget', en: 'Baked Chicken Drumsticks', c: 330 },
    veg: { tr: 'Zeytinyağlı Brokoli', en: 'Broccoli in Olive Oil', c: 90 },
    side: { tr: 'Şehriyeli Pirinç Pilavı', en: 'Rice Pilaf with Orzo', c: 367 },
    extra: { tr: 'Salata Bar', en: 'Salad Bar', c: 90 }
  },
  {
    date: '2026-12-15',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Arapaşı Çorba', en: 'Arabasi Soup', c: 111 },
    main: { tr: 'Kıymalı Ispanak', en: 'Spinach with Minced Meat', c: 190 },
    veg: { tr: 'Patates Yemeği', en: 'Potato Dish', c: 240 },
    side: { tr: 'Sebzeli Kuskus', en: 'Couscous with Vegetables', c: 305 },
    extra: { tr: 'Profiterol', en: 'Profiterole', c: 357 }
  },
  {
    date: '2026-12-16',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Süzme Mercimek Çorba', en: 'Strained Lentil Soup', c: 81 },
    main: { tr: 'Dalyan Köfte', en: 'Dalyan Meatloaf', c: 400 },
    veg: { tr: 'Fırın Karnabahar', en: 'Baked Cauliflower', c: 177 },
    side: { tr: 'Bulgur Pilavı', en: 'Bulgur Pilaf', c: 285 },
    extra: { tr: 'Tarator', en: 'Tarator', c: 153 }
  },
  {
    date: '2026-12-17',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Sebze Çorba', en: 'Vegetable Soup', c: 66 },
    main: { tr: 'Hatay Usulü Tavuk Döner + Turşu', en: 'Hatay Style Chicken Doner & Pickles', c: 300 },
    veg: { tr: 'Kabak Mücver', en: 'Zucchini Fritters', c: 130 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 367 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 104 }
  },
  {
    date: '2026-12-18',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 67 },
    main: { tr: 'Mantı + Yoğurt', en: 'Manti (Turkish Dumplings) with Yogurt', c: 425 },
    veg: { tr: 'Zeytinyağlı Fasülye', en: 'Green Beans in Olive Oil', c: 160 },
    side: { tr: 'Barbunya Pilaki', en: 'Pinto Beans in Olive Oil (Barbunya Pilaki)', c: 580 },
    extra: { tr: 'Browni', en: 'Brownie', c: 382 }
  },

  // 4. Hafta
  {
    date: '2026-12-21',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 81 },
    main: { tr: 'Piliç Elbasan Tava', en: 'Chicken Elbasan Pan', c: 502 },
    veg: { tr: 'Beşamel Soslu Ispanak', en: 'Spinach with Bechamel Sauce', c: 280 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 367 },
    extra: { tr: 'Salata Bar', en: 'Salad Bar', c: 90 }
  },
  {
    date: '2026-12-22',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Anadolu Çorba', en: 'Anatolian Soup', c: 130 },
    main: { tr: 'Şehriyeli Güveç', en: 'Casserole with Vermicelli', c: 502 },
    veg: { tr: 'Fırın Karnabahar', en: 'Baked Cauliflower', c: 245 },
    side: { tr: 'Gül Böreği', en: 'Rose Pastry (Gül Börek)', c: 367 },
    extra: { tr: 'Dilim Yaş Pasta', en: 'Slice of Cake', c: 380 }
  },
  {
    date: '2026-12-23',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Yayla Çorba', en: 'Yayla (Yogurt) Soup', c: 100 },
    main: { tr: 'Hamburger Köfte + Fırın Patates', en: 'Hamburger Patty & Baked Potatoes', c: 600 },
    veg: { tr: 'Pırasa Yemeği', en: 'Leek Dish', c: 182 },
    side: { tr: 'Salçalı Makarna', en: 'Pasta with Tomato Paste', c: 300 },
    extra: { tr: 'Karışık İçecek', en: 'Mixed Beverage', c: 104 }
  },
  {
    date: '2026-12-24',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 67 },
    main: { tr: 'Etli Nohut', en: 'Chickpea Stew with Meat', c: 427 },
    veg: { tr: 'Kabak Kalye', en: 'Zucchini Stew', c: 160 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 367 },
    extra: { tr: 'Havuç Dilim Baklava', en: 'Carrot Slice Baklava', c: 412 }
  },
  {
    date: '2026-12-25',
    dayTr: 'Cuma', dayEn: 'Friday',
    soup: { tr: 'Tutmaç Çorba', en: 'Tutmac Soup', c: 96 },
    main: { tr: 'Kıymalı Sebze Kebabı', en: 'Vegetable Kebab with Minced Meat', c: 282 },
    veg: { tr: 'Fırın Türlü', en: 'Baked Mixed Vegetables', c: 177 },
    side: { tr: 'Domatesli Bulgur Pilavı', en: 'Tomato Bulgur Pilaf', c: 322 },
    extra: { tr: 'Haydari', en: 'Haydari (Yogurt Dip)', c: 96 }
  },

  // 5. Hafta
  {
    date: '2026-12-28',
    dayTr: 'Pazartesi', dayEn: 'Monday',
    soup: { tr: 'Mercimek Çorba', en: 'Lentil Soup', c: 81 },
    main: { tr: 'Kıymalı Ispanak', en: 'Spinach with Minced Meat', c: 190 },
    veg: { tr: 'Beşamel Soslu Brokoli', en: 'Broccoli with Bechamel Sauce', c: 280 },
    side: { tr: 'Penne Makarna', en: 'Penne Pasta', c: 300 },
    extra: { tr: 'Haşhaşlı Revani', en: 'Poppy Seed Revani', c: 300 }
  },
  {
    date: '2026-12-29',
    dayTr: 'Salı', dayEn: 'Tuesday',
    soup: { tr: 'Şehriye Çorba', en: 'Vermicelli Soup', c: 120 },
    main: { tr: 'Tavuk Tantuni + Söğüş', en: 'Chicken Tantuni & Cold Cuts', c: 240 },
    veg: { tr: 'Sebze Mix', en: 'Mixed Vegetables', c: 180 },
    side: { tr: 'Mercimekli Bulgur Pilavı', en: 'Bulgur Pilaf with Lentils', c: 310 },
    extra: { tr: 'Ayran', en: 'Ayran (Yogurt Drink)', c: 80 }
  },
  {
    date: '2026-12-30',
    dayTr: 'Çarşamba', dayEn: 'Wednesday',
    soup: { tr: 'Tavuk Suyu Çorba', en: 'Chicken Broth Soup', c: 108 },
    main: { tr: 'Etli Kuru Fasülye', en: 'White Bean Stew with Meat', c: 292 },
    veg: { tr: 'Kabak Sandal', en: 'Zucchini Boats', c: 160 },
    side: { tr: 'Pirinç Pilavı', en: 'Rice Pilaf', c: 367 },
    extra: { tr: 'Puding', en: 'Pudding', c: 253 }
  },
  {
    date: '2026-12-31',
    dayTr: 'Perşembe', dayEn: 'Thursday',
    soup: { tr: 'Ezogelin Çorba', en: 'Ezogelin Soup', c: 67 },
    main: { tr: 'Ekşili Köfte', en: 'Sour Meatballs', c: 327 },
    veg: { tr: 'Patates Borani', en: 'Potato Borani', c: 250 },
    side: { tr: 'Cevizli Erişte', en: 'Noodles with Walnuts', c: 550 },
    extra: { tr: 'Salata Bar', en: 'Salad Bar', c: 90 }
  }
];

// Dil metinleri
const LABELS = {
  tr: {
    daily: 'Günlük',
    weekly: 'Haftalık',
    monthly: 'Aylık',
    soup: 'Çorba',
    main: 'Ana Yemek',
    veg: 'Vejetaryen',
    side: 'Yan Yemek',
    extra: 'Ekstra',
    totalCal: 'Toplam Kalori',
    todayMenu: 'BUGÜNÜN MENÜSÜ',
    noData: 'Veri Bulunamadı',
    noService: 'Yemek Servisi Yok',
    noServiceDesc: 'Bu tarih için yemekhane kapalı veya menü planlanmamış.',
    dataNotFoundDesc: 'Bu tarih aralığı için menü verisi mevcut değil.',
    switchVeg: 'Vejetaryen Menüye Geç',
    switchMain: 'Klasik Menüye Geç',
    today: 'Bugün',
    prevWorkday: 'Önceki İş Günü',
    nextWorkday: 'Sonraki İş Günü'
  },
  en: {
    daily: 'Daily',
    weekly: 'Weekly',
    monthly: 'Monthly',
    soup: 'Soup',
    main: 'Main Course',
    veg: 'Vegetarian',
    side: 'Side Dish',
    extra: 'Extra',
    totalCal: 'Total Calories',
    todayMenu: "TODAY'S MENU",
    noData: 'No Data Found',
    noService: 'No Service',
    noServiceDesc: 'The cafeteria is closed or no menu is planned for this date.',
    dataNotFoundDesc: 'No menu data available for this date range.',
    switchVeg: 'Switch to Vegetarian Menu',
    switchMain: 'Switch to Classic Menu',
    today: 'Today',
    prevWorkday: 'Prev Workday',
    nextWorkday: 'Next Workday'
  }
};

const getTodayDateString = () => {
  const d = new Date();
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const MealCard = ({ title, item, isVeg = false, toggleAction = null }) => (
  <div
    onClick={toggleAction}
    className={`flex items-center py-3 sm:py-4 border-b border-gray-100 dark:border-slate-700/50 last:border-0 hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors px-2.5 sm:px-3 rounded-lg -mx-1 sm:-mx-2 ${toggleAction ? 'cursor-pointer group select-none active:bg-gray-100 dark:active:bg-slate-800' : ''}`}
  >

    <div className="flex-1 min-w-0 mr-4">
      {/* Başlık ve İkon */}
      <div className="flex items-center gap-2 mb-0.5">
        <span className={`text-xs uppercase tracking-wider font-bold transition-colors ${toggleAction ? 'group-hover:text-gray-600 dark:group-hover:text-slate-300' : ''} text-gray-400 dark:text-slate-500`}>
          {title}
        </span>
        {toggleAction && (
          <RefreshCw
            size={12}
            strokeWidth={2.5}
            className={`transition-all duration-300 ${isVeg ? "text-green-600 dark:text-green-400" : "text-gray-400 dark:text-slate-600"} group-hover:rotate-180 opacity-60 group-hover:opacity-100`}
          />
        )}
      </div>

      <span className={`block font-medium text-base sm:text-lg leading-tight truncate ${isVeg ? 'text-green-600 dark:text-green-400' : 'text-gray-800 dark:text-slate-200'}`}>
        {item.name}
      </span>
    </div>

    {/* Sağ Kısım: Kalori ve kcal yan yana */}
    <div className="text-right shrink-0 min-w-[3.5rem] whitespace-nowrap">
      <span className="text-sm font-bold text-[#C41230] dark:text-red-400">
        {item.cal}
      </span>
      <span className="text-[10px] font-medium text-gray-400 dark:text-slate-500 uppercase ml-1">
        kcal
      </span>
    </div>
  </div>
);

const DailyMenuCard = ({ menu, isToday, compact = false, expanded = false, isEnglish }) => {
  const [isVegMode, setIsVegMode] = useState(false);
  const lang = isEnglish ? 'en' : 'tr';
  const texts = LABELS[lang];

  if (!menu) return null;

  const [y, m, d] = menu.date.split('-').map(Number);
  const dateObj = new Date(y, m - 1, d);
  const dateStr = dateObj.toLocaleDateString(isEnglish ? 'en-US' : 'tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });

  // İlgili dildeki veriyi seç
  const soup = { name: menu.soup[lang], cal: menu.soup.c };
  const main = { name: menu.main[lang], cal: menu.main.c };
  const veg = { name: menu.veg[lang], cal: menu.veg.c };
  const side = { name: menu.side[lang], cal: menu.side.c };
  const extra = { name: menu.extra[lang], cal: menu.extra.c };
  const dayName = isEnglish ? menu.dayEn : menu.dayTr;

  return (
    <div className={`bg-white dark:bg-zinc-900 rounded-2xl shadow-sm hover:shadow-xl dark:shadow-none border ${isToday ? 'border-[#C41230] ring-1 ring-[#C41230]/50' : 'border-gray-200 dark:border-zinc-800'} overflow-hidden transition-all duration-300 w-full h-full flex flex-col`}>
      {isToday && (
        <div className="bg-[#C41230] text-white text-center text-sm font-bold py-2 tracking-widest uppercase shadow-sm">
          {texts.todayMenu}
        </div>
      )}
      <div className={`p-4 sm:p-6 md:p-8 flex flex-col ${expanded ? 'justify-center h-full' : ''}`}>
        <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100 dark:border-slate-700/50">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-slate-100 mb-1">{dayName}</h3>
            <p className="text-base text-gray-500 dark:text-slate-400 font-medium">{dateStr}</p>
          </div>
        </div>

        <div className="space-y-1 flex-1">
          <MealCard title={texts.soup} item={soup} />

          {/* Ana Yemek / Vejetaryen Geçişli Kart */}
          <MealCard
            title={isVegMode ? texts.veg : texts.main}
            item={isVegMode ? veg : main}
            isVeg={isVegMode}
            toggleAction={() => setIsVegMode(!isVegMode)}
          />

          <MealCard title={texts.side} item={side} />
          {!compact && <MealCard title={texts.extra} item={extra} />}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-100 dark:border-slate-700/50 flex justify-between items-center">
          <div className="text-sm text-gray-400 dark:text-slate-500 font-medium uppercase tracking-wide">
            {texts.totalCal}
          </div>
          {/* Toplam Kalori ve kcal yan yana */}
          <div className="text-right whitespace-nowrap">
            <span className="text-xl font-bold text-[#C41230] dark:text-red-400">
              {isVegMode
                ? soup.cal + veg.cal + side.cal + extra.cal
                : soup.cal + main.cal + side.cal + extra.cal
              }
            </span>
            <span className="text-sm font-medium text-gray-400 dark:text-slate-500 uppercase ml-1">kcal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function AGUDiningApp() {
  const [viewMode, setViewMode] = useState('daily'); // 'daily', 'weekly', 'monthly'
  const [currentRefDate, setCurrentRefDate] = useState(new Date());

  // Dark mode state'ini localStorage'dan oku, yoksa sistem tercihini kullan
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      console.log('🚀 Initializing dark mode. localStorage value:', saved);
      
      let initialValue = false;
      // Eğer kullanıcı daha önce bir tercih yapmışsa onu kullan
      if (saved !== null) {
        console.log('📦 Using saved preference:', saved);
        initialValue = saved === 'true';
      } else {
        // Yoksa sistem tercihini kontrol et
        initialValue = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        console.log('🖥️ No saved preference, using system preference:', initialValue ? 'dark' : 'light');
      }
      
      if (initialValue) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      return initialValue;
    }
    return false;
  });

  // Dil state'ini localStorage'dan oku
  const [isEnglish, setIsEnglish] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('language');
      return saved === 'en';
    }
    return false;
  });

  useEffect(() => {
    setCurrentRefDate(new Date());
  }, []);

  // Dark mode sınıfını html etiketine ekle ve localStorage'a kaydet
  useEffect(() => {
    console.log('🎨 Dark mode effect triggered. isDarkMode:', isDarkMode);
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('darkMode', 'true');
      console.log('✅ Set to DARK mode, saved to localStorage');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('darkMode', 'false');
      console.log('✅ Set to LIGHT mode, saved to localStorage');
    }
  }, [isDarkMode]);

  // Dil tercihini localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem('language', isEnglish ? 'en' : 'tr');
  }, [isEnglish]);

  // Explicit handler functions for better production reliability
  const toggleDarkMode = () => {
    console.log('🌓 Toggle clicked! Current mode:', isDarkMode ? 'dark' : 'light');
    setIsDarkMode(prev => {
      const newValue = !prev;
      console.log('🌓 Changing to:', newValue ? 'dark' : 'light');
      
      if (newValue) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('darkMode', 'true');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('darkMode', 'false');
      }
      
      return newValue;
    });
  };

  const toggleLanguage = () => {
    setIsEnglish(prev => !prev);
  };

  const goToToday = () => {
    setCurrentRefDate(new Date());
  };

  const isRefDateToday = () => {
    const today = new Date();
    const current = currentRefDate;
    
    if (viewMode === 'daily') {
      return today.getDate() === current.getDate() && 
             today.getMonth() === current.getMonth() && 
             today.getFullYear() === current.getFullYear();
    }
    if (viewMode === 'weekly') {
      const getMonday = (d) => {
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1);
        return new Date(d.getFullYear(), d.getMonth(), diff).getTime();
      };
      return getMonday(today) === getMonday(current);
    }
    if (viewMode === 'monthly') {
      return today.getMonth() === current.getMonth() && 
             today.getFullYear() === current.getFullYear();
    }
    return false;
  };

  const changeDate = (direction) => {
    const newDate = new Date(currentRefDate);

    if (viewMode === 'monthly') {
      newDate.setMonth(newDate.getMonth() + direction);
    } else {
      const days = viewMode === 'weekly' ? direction * 7 : direction;
      newDate.setDate(newDate.getDate() + days);
    }

    setCurrentRefDate(newDate);
  };

  const getFilteredMenus = () => {
    const year = currentRefDate.getFullYear();
    const month = String(currentRefDate.getMonth() + 1).padStart(2, '0');
    const day = String(currentRefDate.getDate()).padStart(2, '0');
    const refDateStr = `${year}-${month}-${day}`;

    if (viewMode === 'daily') {
      const menu = RAW_MENU_ITEMS.find(m => m.date === refDateStr);
      return menu ? [menu] : null;
    }

    if (viewMode === 'weekly') {
      const dayOfWeek = currentRefDate.getDay();
      const diff = currentRefDate.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
      const monday = new Date(currentRefDate);
      monday.setDate(diff);

      const weekDates = [];
      for (let i = 0; i < 7; i++) {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, '0');
        const dy = String(d.getDate()).padStart(2, '0');
        weekDates.push(`${y}-${m}-${dy}`);
      }
      return RAW_MENU_ITEMS.filter(m => weekDates.includes(m.date));
    }

    if (viewMode === 'monthly') {
      const m = currentRefDate.getMonth();
      const y = currentRefDate.getFullYear();
      return RAW_MENU_ITEMS.filter(item => {
        const [iy, im, id] = item.date.split('-').map(Number);
        return (im - 1) === m && iy === y;
      });
    }

    return [];
  };

  const filteredMenus = getFilteredMenus();

  const getNavTitle = () => {
    const locale = isEnglish ? 'en-US' : 'tr-TR';
    const options = { year: 'numeric', month: 'long' };

    if (viewMode === 'daily') {
      return currentRefDate.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' });
    }
    if (viewMode === 'weekly') {
      const day = currentRefDate.getDay();
      const diff = currentRefDate.getDate() - day + (day === 0 ? -6 : 1);
      const monday = new Date(currentRefDate);
      monday.setDate(diff);
      const sunday = new Date(monday);
      sunday.setDate(monday.getDate() + 6);

      return `${monday.getDate()} - ${sunday.getDate()} ${monday.toLocaleDateString(locale, { month: 'long' })}`;
    }
    if (viewMode === 'monthly') {
      return currentRefDate.toLocaleDateString(locale, options);
    }
  };

  const isCurrentMonthJanuary = currentRefDate.getMonth() === 0 && currentRefDate.getFullYear() === 2026;
  const currentLabels = LABELS[isEnglish ? 'en' : 'tr'];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-black font-sans text-gray-900 dark:text-slate-200 selection:bg-[#C41230] selection:text-white transition-colors duration-300 overflow-x-hidden">
      <header className="bg-white dark:bg-zinc-900 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800 sticky top-0 z-50 transition-colors duration-300">
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center text-gray-900 dark:text-white font-bold text-base sm:text-lg tracking-tight flex-shrink-0">
            <Clock className="mr-1.5 sm:mr-2 flex-shrink-0" size={20} />
            <span className="whitespace-nowrap">11.00 - 14.30</span>
          </div>

          <div className="flex items-center space-x-1.5 sm:space-x-2 flex-shrink-0">
            {/* Dil Değiştirme Butonu */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors flex-shrink-0"
              title={isEnglish ? "Türkçe'ye Geç" : "Switch to English"}
            >
              <Languages size={16} className="sm:w-[18px] sm:h-[18px]" />
              <span>{isEnglish ? 'EN' : 'TR'}</span>
            </button>

            <div className="w-px h-5 sm:h-6 bg-gray-200 dark:bg-zinc-700 mx-0.5 sm:mx-1 flex-shrink-0"></div>

            {/* Tema Değiştirme Butonu */}
            <button
              onClick={toggleDarkMode}
              className="p-1.5 sm:p-2 rounded-lg bg-gray-100 dark:bg-zinc-800 text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors flex-shrink-0"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun size={18} className="sm:w-[20px] sm:h-[20px]" /> : <Moon size={18} className="sm:w-[20px] sm:h-[20px]" />}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col w-full max-w-[1600px] mx-auto px-4 sm:px-6 py-6 sm:py-8">

        <div className="flex flex-col md:flex-row justify-between items-center mb-6 sm:mb-8 gap-3 sm:gap-4 w-full">

          {/* Görünüm Seçici (Daily/Weekly/Monthly) */}
          <div className="flex bg-gray-100 dark:bg-zinc-900 p-1 rounded-xl border border-gray-200 dark:border-zinc-800 w-full md:w-auto shadow-sm">
            {[
              { id: 'daily', label: currentLabels.daily, icon: Calendar },
              { id: 'weekly', label: currentLabels.weekly, icon: List },
              { id: 'monthly', label: currentLabels.monthly, icon: Grid }
            ].map((mode) => (
              <button
                key={mode.id}
                onClick={() => setViewMode(mode.id)}
                className={`flex-1 md:flex-none flex items-center justify-center space-x-1.5 sm:space-x-2 px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium transition-all flex-shrink-0 whitespace-nowrap ${viewMode === mode.id
                  ? 'bg-white dark:bg-zinc-700 text-gray-900 dark:text-white shadow-sm ring-1 ring-gray-200 dark:ring-zinc-600'
                  : 'bg-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 hover:bg-white/80 dark:hover:bg-zinc-800'
                  }`}
              >
                <mode.icon size={16} />
                <span>{mode.label}</span>
              </button>
            ))}
          </div>

          {/* Tarih Navigasyonu ve Bugün Butonu */}
          <div className="flex items-center gap-2 sm:gap-3 w-full md:w-auto justify-between md:justify-end">
            {/* Bugün Butonu */}
            <button
              onClick={goToToday}
              disabled={isRefDateToday()}
              className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm border flex-shrink-0 whitespace-nowrap ${
                isRefDateToday() 
                  ? 'bg-gray-50 dark:bg-zinc-800/50 text-gray-400 dark:text-zinc-600 border-transparent cursor-not-allowed'
                  : 'bg-white dark:bg-zinc-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-zinc-700 border-gray-200 dark:border-zinc-700 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              {currentLabels.today}
            </button>

            {/* Tarih Navigasyonu */}
            <div className="flex items-center space-x-2 sm:space-x-4 bg-gray-100 dark:bg-zinc-900 px-2 sm:px-4 py-1.5 sm:py-2.5 rounded-xl border border-gray-200 dark:border-zinc-800 flex-1 md:flex-none justify-between shadow-sm min-w-0">
              <button
                onClick={() => changeDate(-1)}
                className="p-1 sm:p-1.5 rounded-lg bg-white dark:bg-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors shadow-sm hover:shadow flex-shrink-0"
              >
                <ChevronLeft size={18} className="sm:w-[20px] sm:h-[20px]" />
              </button>

              <span className={`text-sm sm:text-base font-semibold text-gray-800 dark:text-slate-200 min-w-[120px] sm:min-w-[160px] text-center whitespace-nowrap truncate px-1 ${viewMode === 'monthly' ? 'flex-1' : ''}`}>
                {getNavTitle()}
              </span>

              <button
                onClick={() => changeDate(1)}
                className="p-1 sm:p-1.5 rounded-lg bg-white dark:bg-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-700 text-gray-700 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors shadow-sm hover:shadow flex-shrink-0"
              >
                <ChevronRight size={18} className="sm:w-[20px] sm:h-[20px]" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          {viewMode === 'daily' ? (
            <div className="flex-1 flex items-center justify-center w-full">
              <div className="w-full max-w-2xl">
                {filteredMenus && filteredMenus.length > 0 ? (
                  <DailyMenuCard
                    menu={filteredMenus[0]}
                    isToday={filteredMenus[0].date === getTodayDateString()}
                    expanded={true}
                    isEnglish={isEnglish}
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center py-24 bg-white dark:bg-zinc-900 rounded-2xl border border-dashed border-gray-300 dark:border-zinc-800 w-full">
                    <Utensils size={64} className="text-gray-400 dark:text-slate-600 mb-6" />
                    <h3 className="text-2xl font-semibold text-gray-500 dark:text-slate-400">
                      {isCurrentMonthJanuary ? currentLabels.noService : currentLabels.noData}
                    </h3>
                    <p className="text-gray-400 dark:text-slate-500 text-base mt-2">
                      {isCurrentMonthJanuary
                        ? currentLabels.noServiceDesc
                        : currentLabels.dataNotFoundDesc}
                    </p>

                    {/* Hafta Sonu Akıllı Navigasyon */}
                    {viewMode === 'daily' && (currentRefDate.getDay() === 0 || currentRefDate.getDay() === 6) && (
                      <div className="flex items-center gap-2 sm:gap-4 mt-6 sm:mt-8 flex-wrap justify-center">
                        <button
                          onClick={() => {
                            const newDate = new Date(currentRefDate);
                            // Cumartesi (6) ise 1 gün geri (Cuma), Pazar (0) ise 2 gün geri (Cuma)
                            newDate.setDate(newDate.getDate() - (newDate.getDay() === 6 ? 1 : 2));
                            setCurrentRefDate(newDate);
                          }}
                          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-white dark:bg-zinc-800 rounded-lg shadow-sm border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-gray-400 hover:text-[#C41230] dark:hover:text-red-400 hover:border-[#C41230]/30 dark:hover:border-red-400/30 transition-all flex-shrink-0"
                        >
                          <ChevronLeft size={16} />
                          <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">{currentLabels.prevWorkday}</span>
                        </button>
                        <button
                          onClick={() => {
                            const newDate = new Date(currentRefDate);
                            // Cumartesi (6) ise 2 gün ileri (Pazartesi), Pazar (0) ise 1 gün ileri (Pazartesi)
                            newDate.setDate(newDate.getDate() + (newDate.getDay() === 6 ? 2 : 1));
                            setCurrentRefDate(newDate);
                          }}
                          className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 bg-white dark:bg-zinc-800 rounded-lg shadow-sm border border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-gray-400 hover:text-[#C41230] dark:hover:text-red-400 hover:border-[#C41230]/30 dark:hover:border-red-400/30 transition-all flex-shrink-0"
                        >
                          <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">{currentLabels.nextWorkday}</span>
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 auto-rows-fr">
              {filteredMenus && filteredMenus.length > 0 ? (
                filteredMenus.map((menu) => (
                  <DailyMenuCard
                    key={menu.date}
                    menu={menu}
                    isToday={menu.date === getTodayDateString()}
                    compact={viewMode === 'monthly'}
                    isEnglish={isEnglish}
                  />
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center flex-1 py-20 bg-white dark:bg-zinc-900 rounded-2xl border border-dashed border-gray-300 dark:border-zinc-800">
                  <Calendar size={48} className="text-gray-400 dark:text-slate-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-500 dark:text-slate-400">{currentLabels.noData}</h3>
                  <p className="text-gray-400 dark:text-slate-500 text-sm mt-2">{currentLabels.dataNotFoundDesc}</p>
                </div>
              )}
            </div>
          )}
        </div>

      </main>

      <footer className="py-6 text-center">
        <span className="text-sm font-bold tracking-widest text-gray-300 dark:text-zinc-800 select-none">
          BTY
        </span>
      </footer>
    </div>
  );
}