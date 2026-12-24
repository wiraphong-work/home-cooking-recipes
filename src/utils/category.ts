// หมวดหมู่ทั้ง 12 หมวดของเว็บ (Thai → URL-safe slug)
// เวลาเพิ่มสูตรใหม่ ให้ใช้ชื่อหมวดจากรายการนี้
export const CATEGORY_SLUGS: Record<string, string> = {
  'อาหารจานเดียว': 'one-dish',
  'ก๋วยเตี๋ยว/เส้น': 'noodle',
  'แกง/ต้ม': 'curry-soup',
  'ผัด': 'stir-fry',
  'ทอด/ย่าง': 'fried-grilled',
  'ยำ/ลาบ': 'yum',
  'น้ำพริก': 'namprik',
  'อาหารทะเล': 'seafood',
  'อาหารเช้า': 'breakfast',
  'ของว่าง': 'snack',
  'ของหวาน': 'dessert',
  'เครื่องดื่ม': 'drink',
};

export const CATEGORY_INFO: Record<string, { emoji: string; description: string }> = {
  'อาหารจานเดียว': { emoji: '🍚', description: 'ข้าวราด ข้าวผัด ข้าวคลุก อิ่มจบในจานเดียว' },
  'ก๋วยเตี๋ยว/เส้น': { emoji: '🍜', description: 'ก๋วยเตี๋ยว บะหมี่ ขนมจีน ผัดไทย และเมนูเส้นทุกแบบ' },
  'แกง/ต้ม': { emoji: '🍲', description: 'แกงไทยและต้มสมุนไพรหอมเครื่อง น้ำซุปเข้มข้น' },
  'ผัด': { emoji: '🥘', description: 'กับข้าวผัดไฟแรง ทำไว กินกับข้าวสวยร้อนๆ' },
  'ทอด/ย่าง': { emoji: '🍗', description: 'หมู ไก่ ทอดกรอบ ย่างหอม และสเต๊ก' },
  'ยำ/ลาบ': { emoji: '🥗', description: 'ยำ ลาบ น้ำตก ส้มตำ รสจัดจ้าน สมุนไพรหอม' },
  'น้ำพริก': { emoji: '🌶️', description: 'น้ำพริกไทย รสจัด กินกับผักสดผักลวก' },
  'อาหารทะเล': { emoji: '🦐', description: 'กุ้ง หอย ปู ปลา สดเด้ง รสชาติจัดจ้าน' },
  'อาหารเช้า': { emoji: '🥣', description: 'โจ๊ก ข้าวต้ม ไข่กระทะ เริ่มวันอุ่นท้อง' },
  'ของว่าง': { emoji: '🍢', description: 'ของกินเล่น ของทอด ทานเล่นสนุก' },
  'ของหวาน': { emoji: '🍮', description: 'ขนมไทยและของหวานทำเองได้ที่บ้าน' },
  'เครื่องดื่ม': { emoji: '🥤', description: 'เครื่องดื่มสมุนไพรไทย ทั้งร้อนและเย็น' },
};
export function categoryToSlug(category: string): string {
  return CATEGORY_SLUGS[category] || category.replace(/[^a-zA-Z0-9ก-๙]/g, '-').toLowerCase();
}

export function slugToCategory(slug: string): string | undefined {
  return Object.entries(CATEGORY_SLUGS).find(([, s]) => s === slug)?.[0];
}
