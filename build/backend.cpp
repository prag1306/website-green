#include <iostream>
#include <winsock2.h>
#include <string>
#include <fstream>

#pragma comment(lib, "ws2_32.lib")

using namespace std;

string readFile(const string& filename) {
    ifstream file(filename);
    if (!file.is_open()) {
        return "";
    }
    string content((istreambuf_iterator<char>(file)), istreambuf_iterator<char>());
    file.close();
    return content;
}

int main() {
    // 1. Start Windows Sockets
    WSADATA wsaData;
    WSAStartup(MAKEWORD(2, 2), &wsaData);

    // 2. Create the "Phone" (Socket)
    SOCKET serverSocket = socket(AF_INET, SOCK_STREAM, 0);

    // 3. Bind to Port 8080
    sockaddr_in serverAddress;
    serverAddress.sin_family = AF_INET;
    serverAddress.sin_addr.s_addr = INADDR_ANY;
    serverAddress.sin_port = htons(8080);

    if (bind(serverSocket, (struct sockaddr*)&serverAddress, sizeof(serverAddress)) == SOCKET_ERROR) {
        cout << "Error: Could not start server. Port 8080 might be busy." << endl;
        return 1;
    }

    // 4. Start Listening
    listen(serverSocket, SOMAXCONN);
    cout << "---------------------------------------" << endl;
    cout << "SERVER IS RUNNING! (Press Ctrl+C to stop)" << endl;
    cout << "Go to: http://localhost:8080" << endl;
    cout << "---------------------------------------" << endl;

    // 5. THE INFINITE LOOP (Keeps server alive)
    while (true) {
        // Wait for a visitor...
        SOCKET clientSocket = accept(serverSocket, nullptr, nullptr);
        
        if (clientSocket != INVALID_SOCKET) {
            // Read the request
            char buffer[1024] = {0};
            int bytesReceived = recv(clientSocket, buffer, sizeof(buffer) - 1, 0);
            if (bytesReceived > 0) {
                string request(buffer, bytesReceived);
                // Parse the request line
                size_t pos = request.find(" ");
                string path = "/";
                if (pos != string::npos) {
                    size_t pos2 = request.find(" ", pos + 1);
                    if (pos2 != string::npos) {
                        path = request.substr(pos + 1, pos2 - pos - 1);
                    }
                }

                string content;
                string contentType;
                string status = "200 OK";

                if (path == "/") {
                    content = readFile("backend.html");
                    contentType = "text/html";
                } else if (path == "/api/data") {
                    content = "{\"message\":\"Hello from C++\",\"value\":42}";
                    contentType = "application/json";
                } else {
                    content = "404 Not Found";
                    contentType = "text/plain";
                    status = "404 Not Found";
                }

                // Build HTTP response
                string httpResponse = "HTTP/1.1 " + status + "\r\n"
                    "Content-Type: " + contentType + "\r\n"
                    "Content-Length: " + to_string(content.length()) + "\r\n"
                    "Connection: close\r\n"
                    "\r\n" + content;

                // Send it
                send(clientSocket, httpResponse.c_str(), httpResponse.length(), 0);
            }

            // Hang up on this specific visitor
            closesocket(clientSocket);
        }
    }

    // (This part is never reached unless you force quit)
    closesocket(serverSocket);
    WSACleanup();
    return 0;
}