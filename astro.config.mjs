import { defineConfig } from 'astro/config';

// ========================================================
//  ตั้งค่าสำหรับ GitHub Pages
//  URL ปลายทาง: https://wiraphong-work.github.io/home-cooking-recipes/
// ========================================================
//
//  ถ้าวันหลังเปลี่ยนเป็น custom domain (เช่น kruabaanban.com):
//    1. ลบบรรทัด `base:` ออก
//    2. เปลี่ยน `site:` เป็น URL ของ domain
//    3. สร้างไฟล์ public/CNAME ที่มีชื่อ domain
//
export default defineConfig({
  site: 'https://wiraphong-work.github.io',
  base: '/home-cooking-recipes',
  // ลิงก์หมวดหมู่เก่า → หมวดใหม่
  redirects: {
    '/category/กับข้าว': '/home-cooking-recipes/category/',
    '/category/อาหารท้องถิ่น': '/home-cooking-recipes/category/',
    '/category/ซีฟู้ด': '/home-cooking-recipes/category/seafood/',
    '/category/เมนูกุ้ง': '/home-cooking-recipes/category/seafood/',
    '/category/เมนูปลา': '/home-cooking-recipes/category/seafood/',
    '/category/ต้ม': '/home-cooking-recipes/category/curry-soup/',
    '/category/ต้ม-ซุป': '/home-cooking-recipes/category/curry-soup/',
    '/category/ต้ม-แกง': '/home-cooking-recipes/category/curry-soup/',
    '/category/แกง': '/home-cooking-recipes/category/curry-soup/',
    '/category/แกง-น้ำพริก': '/home-cooking-recipes/category/curry-soup/',
    '/category/หม้อไฟ': '/home-cooking-recipes/category/curry-soup/',
    '/category/ผัด': '/home-cooking-recipes/category/stir-fry/',
    '/category/เมนูผัด': '/home-cooking-recipes/category/stir-fry/',
    '/category/เมนูไข่': '/home-cooking-recipes/category/stir-fry/',
    '/category/เมนูหมู': '/home-cooking-recipes/category/fried-grilled/',
    '/category/เมนูไก่': '/home-cooking-recipes/category/fried-grilled/',
    '/category/สเต๊ก': '/home-cooking-recipes/category/fried-grilled/',
    '/category/เมนูยำ': '/home-cooking-recipes/category/yum/',
    '/category/ยำ-ส้มตำ': '/home-cooking-recipes/category/yum/',
    '/category/เมนูเส้น': '/home-cooking-recipes/category/noodle/',
    // สูตรซ้ำที่ลบแล้ว → สูตรที่เก็บไว้
    '/recipes/khai-look-koei': '/home-cooking-recipes/recipes/khai-look-khoey/',
    '/recipes/khanom-mor-kaeng-puak': '/home-cooking-recipes/recipes/khanom-mor-gaeng-phueak/',
  },
  trailingSlash: 'always',
  build: {
    format: 'directory'
  }
});
