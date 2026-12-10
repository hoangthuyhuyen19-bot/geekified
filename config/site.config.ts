/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Geekified',

  description: 'Gadget reviews, Android & iOS guides and tech tips that make your devices work harder — from Geekified.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://geekified.co.uk',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Gadget Reviews',
      slug: 'gadget-reviews',
      description: 'Gadget Reviews articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Phone Guides',
      slug: 'phone-guides',
      description: 'Phone Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Tips & Tricks',
      slug: 'tips-tricks',
      description: 'Tips & Tricks articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Wearable Reviews',
      slug: 'wearable-reviews',
      description: 'Wearable Reviews articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Privacy & Security Tips',
      slug: 'privacy-tips',
      description: 'Privacy & Security Tips articles and buying advice',
    },
  ],
};


/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
