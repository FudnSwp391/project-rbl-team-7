#!/usr/bin/env node
const crypto = require("crypto");

const [
  ,
  ,
  orderCodeArg,
  amountArg,
  descriptionArg = "Tourify payment",
  referenceArg = `MOCK${Date.now()}`,
] = process.argv;

const checksumKey = process.env.PAYOS_CHECKSUM_KEY;

if (!checksumKey || !orderCodeArg || !amountArg) {
  console.error(
    "Usage: PAYOS_CHECKSUM_KEY=<checksum-key> node scripts/payos-webhook-payload.js <orderCode> <amount> [description] [reference]"
  );
  process.exit(1);
}

const data = {
  accountNumber: "1234567890",
  amount: Number(amountArg),
  code: "00",
  counterAccountBankId: "970422",
  counterAccountBankName: "MB Bank",
  counterAccountName: "NGUYEN VAN A",
  counterAccountNumber: "999988887777",
  currency: "VND",
  desc: "success",
  description: descriptionArg,
  orderCode: Number(orderCodeArg),
  paymentLinkId: `mock_${orderCodeArg}`,
  reference: referenceArg,
  transactionDateTime: formatLocalDateTime(new Date()),
  virtualAccountName: "TOURIFY",
  virtualAccountNumber: "1234567890",
};

const signedText = Object.keys(data)
  .sort()
  .map((key) => `${key}=${data[key] ?? ""}`)
  .join("&");

const signature = crypto
  .createHmac("sha256", checksumKey)
  .update(signedText, "utf8")
  .digest("hex");

process.stdout.write(
  JSON.stringify(
    {
      code: "00",
      desc: "success",
      success: true,
      data,
      signature,
    },
    null,
    2
  )
);

function formatLocalDateTime(date) {
  const pad = (value) => String(value).padStart(2, "0");
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
  ].join("-") + " " + [
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds()),
  ].join(":");
}
