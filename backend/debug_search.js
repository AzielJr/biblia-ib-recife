import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: '92.113.38.158',
  port: 3306,
  user: 'novo_usuario',
  password: 'sua_senha',
  database: 'biblia'
});

async function testarBusca(termo) {
  console.log(`\n--- TESTANDO BUSCA POR: "${termo}" ---`);
  
  try {
    const numero = parseInt(termo);
    const isNumero = !isNaN(numero);
    
    let query = '';
    let params = [];

    if (isNumero) {
      console.log('Detectado como NÚMERO');
      query = 'SELECT * FROM biblia_cc WHERE numero = ? LIMIT 1';
      params = [numero];
    } else {
      console.log('Detectado como TEXTO');
      query = `
        SELECT id, numero, titulo FROM biblia_cc 
        WHERE titulo LIKE ? OR hino LIKE ? 
        LIMIT 5
      `;
      const likeTerm = `%${termo}%`;
      params = [likeTerm, likeTerm];
    }

    console.log('Query:', query);
    console.log('Params:', params);

    const [rows] = await pool.query(query, params);
    console.log(`Resultados encontrados: ${rows.length}`);
    if (rows.length > 0) {
      rows.forEach(r => console.log(` - Hino ${r.numero}: ${r.titulo}`));
    } else {
      console.log('Nenhum resultado.');
    }

  } catch (err) {
    console.error('❌ ERRO NA QUERY:', err.message);
  }
}

async function run() {
  await testarBusca('283');        // Teste por número
  await testarBusca('Mais Perto'); // Teste por título
  process.exit(0);
}

run();
