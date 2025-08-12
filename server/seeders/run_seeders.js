import { loadBooksToDatabase } from "./load_books.js";
import { loadLoansToDatabase } from "./load_loans.js";
import { loadUsersToDatabase } from "./load_users.js";

(async () => {
    try {
        console.log('🚀 Starting seeders...');

        await loadUsersToDatabase();
        await loadBooksToDatabase();
        await loadLoansToDatabase();
        console.log('✅ All seeders executed successfully.');
    } catch (error) {
        console.error('❌ Error executing seeders:', error.message);
    } finally {
        process.exit();
    }
})();
