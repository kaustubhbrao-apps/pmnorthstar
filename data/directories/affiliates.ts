// Paid outbound links for directory entries, keyed "directory/entry".
// An entry shows a "Visit" button only once its link is filled in here; the
// plain source link stays as the citation for the facts on the page.
// Each line below needs Kaustubh's own sign-up with that programme (found
// on 31 Dec 2026). Paste the tracking link in place of "" to switch it on.
export const affiliateLinks: Record<string, string> = {
  // Zoho affiliate programme
  "hr-payroll-software/zoho-payroll": "",
  "hr-payroll-software/zoho-people": "",
  "saas-pricing/zoho-books": "",
  "saas-pricing/zoho-mail": "",
  // greytHR customer referral programme (open to anyone)
  "hr-payroll-software/greythr": "",
  // monday.com affiliate programme
  "pm-tools/monday-work-management": "",
  // ClickUp affiliate programme
  "pm-tools/clickup": "",
  // Coursera affiliate programme on Impact
  "certifications/ibm-ai-product-manager-coursera": "",
  // upGrad through Cuelinks
  "pm-courses/upgrad-duke-ce-pg-certificate-product-management": "",
  // Simplilearn: no confirmed programme yet (31 Dec 2026)
  "pm-courses/sp-jain-simplilearn-professional-certification-product-management": "",
  // Shiprocket affiliate partnership
  "saas-pricing/shiprocket": "",
  // Miro affiliate programme on PartnerStack
  "pm-tools/miro": "",
  // Freshworks affiliate programme (Freshdesk)
  "saas-pricing/freshdesk": "",
  // Cashfree affiliate programme
  "saas-pricing/cashfree-payment-gateway": "",
  // Interakt referral partnership (approval needed)
  "saas-pricing/interakt": "",
  // Keka referral partners (approval needed)
  "hr-payroll-software/keka": "",
  // Amplitude affiliate programme on PartnerStack (approval needed)
  "pm-tools/amplitude": "",
  // Dovetail referral partner programme
  "pm-tools/dovetail": "",
  // Zimyo partner programme (approval needed)
  "hr-payroll-software/zimyo": "",
  // PayU partner portal referral link
  "saas-pricing/payu-payment-gateway": "",
  // Razorpay partner programme (approval needed)
  "saas-pricing/razorpay-payment-gateway": "",
  "hr-payroll-software/razorpayx-payroll": "",
};

export function affiliateFor(dir: string, slug: string): string | undefined {
  const url = affiliateLinks[`${dir}/${slug}`];
  return url && /^https:\/\//.test(url) ? url : undefined;
}

export function directoryHasAffiliates(dir: string): boolean {
  return Object.keys(affiliateLinks).some((k) => k.startsWith(`${dir}/`) && affiliateFor(dir, k.slice(dir.length + 1)));
}

export const AFFILIATE_DISCLOSURE =
  "Some Visit links are affiliate links: NorthStar may earn a commission if you sign up through them, at no extra cost to you. It doesn't change what is listed or how it ranks.";
