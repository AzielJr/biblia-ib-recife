import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: '92.113.38.158',
  port: 3306,
  user: 'novo_usuario',
  password: 'sua_senha',
  database: 'biblia'
});

async function test() {
  try {
    console.log('Testando conexão...');
    const [rows] = await pool.query('SELECT 1 as val');
    console.log('Conexão OK:', rows);
    
    console.log('Buscando Hino 283...');
    const [hino] = await pool.query('SELECT * FROM biblia_cc WHERE numero = 283');
    console.log('Hino encontrado:', hino.length > 0 ? 'SIM' : 'NÃO');
    if(hino.length > 0) console.log(hino[0].titulo);
    
    process.exit(0);
  } catch (err) {
    console.error('ERRO:', err.message);
    process.exit(1);
  }
}

test();
