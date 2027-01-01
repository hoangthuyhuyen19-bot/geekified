/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Geekified',

  description: 'Gadget reviews, Android & iOS guides and tech tips that make your devices work harder — from Geekified.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://geekified.co.uk',

  contactEmail: 'info@geekified.co.uk',

  categories: [
    {
      id: 'category-1',
      name: 'Gadget Reviews',
      slug: 'gadget-reviews',
      description: 'Gadgets tested the way you will actually use them',
    },
    {
      id: 'category-2',
      name: 'Phone Buying Guides',
      slug: 'phone-guides',
      description: 'Choosing a phone by what matters, not the spec sheet',
    },
    {
      id: 'category-3',
      name: 'Wearable Reviews',
      slug: 'wearable-reviews',
      description: 'Smartwatches and fitness bands compared',
    },
    {
      id: 'category-4',
      name: 'Best Gadget Picks',
      slug: 'best-gadget-picks',
      description: 'Top gadgets by use case and budget',
    },
    {
      id: 'category-5',
      name: 'Head-to-Head',
      slug: 'gadget-comparisons',
      description: 'Devices compared spec by spec, price by price',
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
