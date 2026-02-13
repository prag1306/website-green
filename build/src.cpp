#include "crow_all.h"
#include "sqlite3.h"
#include <iostream>

int main() {
    // 1. Test SQLite
    sqlite3* db;
    if (sqlite3_open("campus.db", &db)) {
        std::cerr << "Error opening DB: " << sqlite3_errmsg(db) << std::endl;
        return 1;
    } else {
        std::cout << "Database connected!" << std::endl;
    }
    sqlite3_close(db);

    // 2. Start Web Server
    crow::SimpleApp app;

    CROW_ROUTE(app, "/")([](){
        return "Hello from C++ Backend!";
    });

    app.port(8080).multithreaded().run();
}