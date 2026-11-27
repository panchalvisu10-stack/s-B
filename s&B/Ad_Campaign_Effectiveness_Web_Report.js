"use strict";

const campaigns = [{"name": "Social Launch", "channel": "Social Media", "spend": 12000, "impressions": 240000, "clicks": 7200, "conversions": 360, "ctr": 3.0, "cvr": 5.0, "cpc": 1.6666666666666667, "cpa": 33.333333333333336}, {"name": "Search Boost", "channel": "Search Ads", "spend": 15000, "impressions": 180000, "clicks": 9000, "conversions": 630, "ctr": 5.0, "cvr": 7.000000000000001, "cpc": 1.6666666666666667, "cpa": 23.80952380952381}, {"name": "Video Reach", "channel": "Video Ads", "spend": 10000, "impressions": 300000, "clicks": 4500, "conversions": 180, "ctr": 1.5, "cvr": 4.0, "cpc": 2.2222222222222223, "cpa": 55.55555555555556}, {"name": "Email Promo", "channel": "Email", "spend": 5000, "impressions": 80000, "clicks": 6400, "conversions": 512, "ctr": 8.0, "cvr": 8.0, "cpc": 0.78125, "cpa": 9.765625}, {"name": "Display Awareness", "channel": "Display Ads", "spend": 9000, "impressions": 220000, "clicks": 3300, "conversions": 132, "ctr": 1.5, "cvr": 4.0, "cpc": 2.727272727272727, "cpa": 68.18181818181819}, {"name": "Retargeting", "channel": "Social Media", "spend": 8000, "impressions": 100000, "clicks": 6000, "conversions": 540, "ctr": 6.0, "cvr": 9.0, "cpc": 1.3333333333333333, "cpa": 14.814814814814815}, {"name": "Seasonal Sale", "channel": "Search Ads", "spend": 18000, "impressions": 260000, "clicks": 10400, "conversions": 728, "ctr": 4.0, "cvr": 7.000000000000001, "cpc": 1.7307692307692308, "cpa": 24.725274725274726}, {"name": "Brand Story", "channel": "Video Ads", "spend": 11000, "impressions": 280000, "clicks": 5600, "conversions": 280, "ctr": 2.0, "cvr": 5.0, "cpc": 1.9642857142857142, "cpa": 39.285714285714285}, {"name": "Local Offer", "channel": "Email", "spend": 6000, "impressions": 90000, "clicks": 7200, "conversions": 576, "ctr": 8.0, "cvr": 8.0, "cpc": 0.8333333333333334, "cpa": 10.416666666666666}, {"name": "Product Spotlight", "channel": "Display Ads", "spend": 13000, "impressions": 250000, "clicks": 5000, "conversions": 250, "ctr": 2.0, "cvr": 5.0, "cpc": 2.6, "cpa": 52.0}];
const fmt = n => new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(n);
const pct = n => n.toFixed(2) + "%";
const total = key => campaigns.reduce((sum, campaign) => sum + campaign[key], 0);
const ctr = campaign => campaign.clicks / campaign.impressions * 100;
const cvr = campaign => campaign.conversions / campaign.clicks * 100;
const cpc = campaign => campaign.spend / campaign.clicks;
const cpa = campaign => campaign.spend / campaign.conversions;
const allClicks = total("clicks");
const allConv = total("conversions");
const allSpend = total("spend");
const allImps = total("impressions");
const overallCTR = allClicks / allImps * 100;
const overallCVR = allConv / allClicks * 100;

document.getElementById("kpis").innerHTML = [
  ["Total spend", "₹" + fmt(allSpend), "Across 10 sample campaigns"],
  ["Impressions", fmt(allImps), "Total ad views"],
  ["Clicks", fmt(allClicks), "Audience interactions"],
  ["Conversions", fmt(allConv), "Recorded desired actions"]
].map(item => `<div class="card kpi"><div class="label">${item[0]}</div><div class="value">${item[1]}</div><div class="hint">${item[2]}</div></div>`).join("");

const channels = ["All", ...new Set(campaigns.map(campaign => campaign.channel))];
document.getElementById("channel").innerHTML = channels.map(channel => `<option>${channel}</option>`).join("");

function renderTable() {
  const channel = document.getElementById("channel").value;
  const rows = campaigns.filter(campaign => channel === "All" || campaign.channel === channel);
  document.getElementById("dataRows").innerHTML = rows.map(campaign =>
    `<tr><td><strong>${campaign.name}</strong></td><td>${campaign.channel}</td><td>₹${fmt(campaign.spend)}</td><td>${fmt(campaign.impressions)}</td><td>${fmt(campaign.clicks)}</td><td>${fmt(campaign.conversions)}</td><td>${pct(ctr(campaign))}</td><td>${pct(cvr(campaign))}</td><td>₹${fmt(cpc(campaign))}</td><td>₹${fmt(cpa(campaign))}</td></tr>`
  ).join("");
}

document.getElementById("channel").addEventListener("change", renderTable);
renderTable();

const vals = campaigns.map(campaign => campaign.conversions).sort((a, b) => a - b);
const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
const med = (vals[4] + vals[5]) / 2;
const variance = vals.reduce((sum, value) => sum + (value - avg) ** 2, 0) / vals.length;
const sd = Math.sqrt(variance);

document.getElementById("stats").innerHTML = [
  ["Number of campaigns", campaigns.length],
  ["Mean conversions", fmt(avg)],
  ["Median conversions", fmt(med)],
  ["Mode", "No mode (all values unique)"],
  ["Population variance", fmt(variance)],
  ["Population standard deviation", fmt(sd)]
].map(item => `<div class="statline"><span>${item[0]}</span><strong>${item[1]}</strong></div>`).join("");

function bars(id, getValue, suffix) {
  const max = Math.max(...campaigns.map(getValue));
  document.getElementById(id).innerHTML = campaigns.map(campaign =>
    `<div class="barrow"><span>${campaign.name}</span><div class="track"><div class="fill" style="width:${getValue(campaign) / max * 100}%"></div></div><strong>${getValue(campaign).toFixed(1)}${suffix}</strong></div>`
  ).join("");
}

bars("conversionBars", campaign => campaign.conversions, "");
bars("ctrBars", ctr, "%");
document.getElementById("overallCVR").textContent = pct(overallCVR);

const xs = campaigns.map(campaign => campaign.clicks);
const ys = campaigns.map(campaign => campaign.conversions);
const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
const my = ys.reduce((a, b) => a + b, 0) / ys.length;
const corr = xs.reduce((sum, x, index) => sum + (x - mx) * (ys[index] - my), 0) /
  Math.sqrt(xs.reduce((sum, x) => sum + (x - mx) ** 2, 0) * ys.reduce((sum, y) => sum + (y - my) ** 2, 0));

document.getElementById("corr").textContent = corr.toFixed(3);
document.getElementById("prob").textContent = pct(overallCVR);

const bestCVR = [...campaigns].sort((a, b) => cvr(b) - cvr(a))[0];
const bestCTR = [...campaigns].sort((a, b) => ctr(b) - ctr(a))[0];
const bestCPA = [...campaigns].sort((a, b) => cpa(a) - cpa(b))[0];

document.getElementById("findingsText").innerHTML = `<ul><li><strong>${bestCVR.name}</strong> has the highest conversion rate at ${pct(cvr(bestCVR))}.</li><li><strong>${bestCTR.name}</strong> has the highest click-through rate at ${pct(ctr(bestCTR))}.</li><li><strong>${bestCPA.name}</strong> has the lowest cost per acquisition at ₹${fmt(cpa(bestCPA))}.</li><li>Overall CTR is ${pct(overallCTR)} and overall conversion rate is ${pct(overallCVR)}.</li><li>The clicks-to-conversions correlation is ${corr.toFixed(3)}, indicating a positive relationship in this sample. Correlation does not prove causation.</li></ul>`;

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("primaryNavigation");

function setNavigationOpen(isOpen) {
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  navLinks.classList.toggle("is-open", isOpen);
}

navToggle.addEventListener("click", () => {
  setNavigationOpen(navToggle.getAttribute("aria-expanded") !== "true");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => setNavigationOpen(false));
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    setNavigationOpen(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) {
    setNavigationOpen(false);
  }
});
