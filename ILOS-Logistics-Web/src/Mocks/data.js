export const overviewStats = [
  {
    label: "Total orders",
    value: "1,284",
    change: "+12.8%",
    tone: "positive",
    icon: "ClipboardList",
  },
  {
    label: "Active shipments",
    value: "856",
    change: "+8.2%",
    tone: "positive",
    icon: "Package",
  },
  {
    label: "In transit",
    value: "324",
    change: "Live operations",
    tone: "neutral",
    icon: "Truck",
  },
  {
    label: "Delayed shipments",
    value: "18",
    change: "Needs attention",
    tone: "negative",
    icon: "ClockAlert",
  },
];

export const shipments = [
  {
    id: "SHP-24081",
    customer: "Apex Industrial Pvt. Ltd.",
    route: "Ahmedabad → Mumbai",
    vehicle: "GJ-01-RK-4821",
    eta: "Today, 4:30 PM",
    status: "In Transit",
  },
  {
    id: "SHP-24080",
    customer: "Northstar Retail",
    route: "Surat → Pune",
    vehicle: "GJ-05-BV-1108",
    eta: "Today, 6:15 PM",
    status: "Delayed",
  },
  {
    id: "SHP-24079",
    customer: "Meridian Components",
    route: "Vadodara → Jaipur",
    vehicle: "GJ-06-AX-2290",
    eta: "Tomorrow, 9:00 AM",
    status: "In Transit",
  },
  {
    id: "SHP-24078",
    customer: "BluePeak Foods",
    route: "Rajkot → Indore",
    vehicle: "GJ-03-KL-7012",
    eta: "Delivered, 10:42 AM",
    status: "Delivered",
  },
  {
    id: "SHP-24077",
    customer: "Apex Industrial Pvt. Ltd.",
    route: "Ahmedabad → Nashik",
    vehicle: "GJ-01-HH-6081",
    eta: "Tomorrow, 1:20 PM",
    status: "Booked",
  },
];

export const activity = [
  {
    title: "Shipment SHP-24081 departed Ahmedabad hub",
    detail: "Vehicle GJ-01-RK-4821 · 12 minutes ago",
    type: "success",
  },
  {
    title: "Delivery exception reported for SHP-24080",
    detail: "Customer unavailable · 28 minutes ago",
    type: "warning",
  },
  {
    title: "New order ORD-10942 received",
    detail: "Apex Industrial Pvt. Ltd. · 46 minutes ago",
    type: "info",
  },
  {
    title: "POD approved for SHP-24078",
    detail: "BluePeak Foods · 1 hour ago",
    type: "success",
  },
];

const names = [
  "Apex Industrial Pvt. Ltd.",
  "Northstar Retail",
  "Meridian Components",
  "BluePeak Foods",
  "Westline Traders",
  "Orion Auto Parts",
  "Evergreen Pharma",
];
const places = [
  "Ahmedabad → Mumbai",
  "Surat → Pune",
  "Vadodara → Jaipur",
  "Rajkot → Indore",
  "Gandhinagar → Delhi",
  "Anand → Nashik",
];
const statuses = [
  "In Transit",
  "Delivered",
  "Booked",
  "Delayed",
  "Confirmed",
  "Pending",
];
const vehicles = [
  "GJ-01-RK-4821",
  "GJ-05-BV-1108",
  "GJ-06-AX-2290",
  "GJ-03-KL-7012",
  "GJ-18-MN-9201",
];
export function makeRows(module, count = 18) {
  return Array.from({ length: count }, (_, i) => {
    const row = {};
    module.fields.forEach((field, j) => {
      if (/status/i.test(field))
        row[field] = statuses[(i + module.id.length) % statuses.length];
      else if (/customer|vendor|party|consignee|owner/i.test(field))
        row[field] = names[i % names.length];
      else if (/route|lane/i.test(field))
        row[field] = places[i % places.length];
      else if (/vehicle/i.test(field))
        row[field] = vehicles[i % vehicles.length];
      else if (/amount|rate|limit/i.test(field))
        row[field] = `₹${(12500 + i * 1875).toLocaleString("en-IN")}`;
      else if (
        /date|time|eta|expiry|renewal|uploaded|run|sync|signal/i.test(field)
      )
        row[field] = [
          "Today, 10:30 AM",
          "04 Dec 2026",
          "05 Dec 2026",
          "06 Dec 2026",
        ][i % 4];
      else if (/temperature/i.test(field)) row[field] = `${2 + (i % 7)}°C`;
      else if (/confidence/i.test(field)) row[field] = `${88 + (i % 10)}%`;
      else if (/phone/i.test(field))
        row[field] = `+91 98${(76543210 + i).toString().slice(-8)}`;
      else row[field] = `${module.id}-${String(1001 + i).padStart(4, "0")}`;
    });
    return { _id: `${module.slug}-${i}`, ...row };
  });
}
