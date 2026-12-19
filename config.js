import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

export const APP_CONFIG = {
  farmName: 'Divya Agro Farms',
  tagline: 'Farm-Direct Hygienic Pork, Marinated Cuts & Breeding Stock',
  whatsappNumber: '919966966538', // Replace with your 12-digit WhatsApp number
  upiId: '8522943295@ybl',          // Replace with your UPI ID for prepaid orders
  currency: '₹'
};

export const supabase = createClient(
  'https://ubjtrwjwekxbgczvqqsa.supabase.co',
  'sb_publishable_gpCSGoUInwT-WTlIgmvUvw_tFZqWguN'
);

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatMoney(amount) {
  return `${APP_CONFIG.currency}${Number(amount || 0).toFixed(2)}`;
}

