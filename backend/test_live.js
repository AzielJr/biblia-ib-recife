async function testarAPI() {
  const url = 'https://biblia-api-three.vercel.app/api/health';
  console.log('Testando URL:', url);
  
  try {
    const res = await fetch(url);
    console.log('Status:', res.status);
    
    if (res.ok) {
      const data = await res.json();
      console.log('Resposta:', data);
    } else {
      const text = await res.text();
      console.log('Erro Texto:', text);
    }
  } catch (err) {
    console.error('Erro de conexão:', err.message);
  }
}

testarAPI();
