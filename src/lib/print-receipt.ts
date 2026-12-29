interface PrintableReceipt {
  text: string;
  paperWidth: 58 | 80;
}

// 32 karakter (58 mm) dan 48 karakter (80 mm) sama-sama 1,5 mm per karakter,
// jadi ukuran font yang sama pas untuk kedua lebar kertas.
const STYLE = `
  * { margin: 0; padding: 0; }
  pre {
    width: max-content;
    margin: 0 auto;
    padding: 3mm 0;
    font: 2.5mm/1.25 "Courier New", monospace;
    color: #000;
  }
`;

const PX_TO_MM = 25.4 / 96;

/** Membuka dialog cetak browser berisi struk saja, tanpa halaman aplikasi. */
export function printReceipt({ text, paperWidth }: PrintableReceipt) {
  const iframe = document.createElement("iframe");
  iframe.setAttribute("aria-hidden", "true");
  iframe.style.cssText = `position:fixed;left:-9999px;top:0;border:0;width:${paperWidth}mm;height:1px;`;
  iframe.srcdoc = "<!doctype html><title>Struk</title>";

  iframe.onload = () => {
    const win = iframe.contentWindow;
    const doc = iframe.contentDocument;
    if (!win || !doc) return iframe.remove();

    const style = doc.createElement("style");
    style.textContent = STYLE;
    doc.head.append(style);

    const pre = doc.createElement("pre");
    pre.textContent = text;
    doc.body.append(pre);

    // Panjang kertas mengikuti isi struk supaya tidak terpotong ke halaman 2.
    // Minimal sedikit lebih panjang dari lebarnya, supaya tidak dianggap landscape.
    const contentHeight = pre.getBoundingClientRect().height * PX_TO_MM;
    const height = Math.max(Math.ceil(contentHeight), paperWidth) + 1;
    style.textContent += `@page { size: ${paperWidth}mm ${height}mm; margin: 0; }`;

    win.onafterprint = () => iframe.remove();
    win.focus();
    win.print();
  };

  document.body.append(iframe);
}
