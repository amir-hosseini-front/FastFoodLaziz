export const adminNavigation = [
  { title: 'خانه', icon: 'home', path: '/admin' },
  { title: 'دسته‌بندی‌ها', icon: 'boxes', path: '/admin/categories' },
  {
    title: 'محصولات',
    icon: 'burger',
    children: [
      { title: 'فهرست محصولات', path: '/admin/products' },
      { title: 'گروه‌های انتخاب', path: '/admin/selection-groups' },
      { title: 'مخلفات اضافه', path: '/admin/extra-items' },
      { title: 'پیتزای دلخواه', path: '/admin/custom-pizza' },
      { title: 'برگر دلخواه', path: '/admin/custom-burger' },
    ],
  },
  { title: 'سفارش‌ها', icon: 'clipboard', path: '/admin/orders' },
  { title: 'ثبت سفارش', icon: 'clipboard', path: '/admin/new-order' },
  { title: 'نمایشگر آشپزخانه', icon: 'chef', path: '/admin/kitchen' },
  { title: 'مشتریان', icon: 'users', path: '/admin/customers' },
  { title: 'کدهای تخفیف', icon: 'discount', path: '/admin/discounts' },
  { title: 'گزارش‌ها', icon: 'chart', path: '/admin/reports' },
  { title: 'حسابداری', icon: 'chart', path: '/admin/accounting' },
  { title: 'نقش‌ها و سطح دسترسی', icon: 'users', path: '/admin/roles' },
  { title: 'تنظیمات', icon: 'settings', path: '/admin/settings' },
];
