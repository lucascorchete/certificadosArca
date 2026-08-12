const form = document.querySelector('#certificate-form');
const status = document.querySelector('#status');
const downloads = document.querySelector('#downloads');
const button = form.querySelector('button');

function downloadLink(id, contents, name) {
  const link = document.querySelector(id);
  link.href = URL.createObjectURL(new Blob([contents], { type: 'application/x-pem-file' }));
  link.download = name;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  status.hidden = false; downloads.hidden = true; button.disabled = true;
  status.textContent = 'Generando certificado. Este proceso puede tardar unos segundos…';
  try {
    const payload = Object.fromEntries(new FormData(form));
    const response = await fetch('/api/certificates', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'No se pudo generar el certificado.');
    downloadLink('#cert-download', result.cert, `${payload.alias}.crt`);
    downloadLink('#key-download', result.key, `${payload.alias}.key`);
    form.reset();
    status.textContent = `Proceso completado${result.id ? ` (ID: ${result.id})` : ''}.`;
    downloads.hidden = false;
  } catch (error) {
    status.textContent = error instanceof Error ? error.message : 'Ocurrió un error inesperado.';
  } finally { button.disabled = false; }
});
