import sql from 'mssql';

const config = {

    server: 'DESKTOP-FVA15IL',
    database: 'R.Y.H',
    user: 'R.Y.H',
    password: '123',
    options: {
        trustedConnection: false,  
        encrypt: true,
        enableArithAbort: true,
        trustServerCertificate: true,
    }
}


const connectToDatabase = async () => {
    try {
        // Create a connection pool
        let pool = await sql.connect(config);
        console.log('Connected to the database!');
        return pool;
    } catch (err) {
        console.error('Database connection failed! Error:', err);
        throw err;
    }
};

export default connectToDatabase;
