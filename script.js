function formatName(number) {
  // pastikan diawali 62
  if (!number.startsWith('62')) return '';

  let local = number.substring(2);

  let part1 = local.substring(0, 3);
  let part2 = local.substring(3, 7);
  let part3 = local.substring(7);

  return `+62 ${part1}-${part2}-${part3}`;
}

function convert() {
  const file = document.getElementById('fileInput').files[0];
  if (!file) return alert('Upload file TXT dulu');

  const reader = new FileReader();
  reader.onload = function(e) {
    const lines = e.target.result.split(/\r?\n/);
    let vcf = '';

    lines.forEach(line => {
      let num = line.trim();
      if (!num) return;

      if (!num.startsWith('62')) return;

      let name = formatName(num);

      vcf += `BEGIN:VCARD
VERSION:3.0
FN:${name}
TEL:+${num}
END:VCARD
`;
    });

    document.getElementById('preview').value = vcf;

    const blob = new Blob([vcf], { type: 'text/vcard' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'contacts.vcf';
    a.click();
  };

  reader.readAsText(file);
}
