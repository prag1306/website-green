#include <iostream>
#include <winsock2.h> // Windows Socket Header
#include <ws2tcpip.h>

// Need to link with Ws2_32.lib
#pragma comment(lib, "ws2_32.lib") 

using namespace std;

int main() {
    // 1. Initialize Winsock (Windows specific requirement)
    WSADATA wsaData;
    if (WSAStartup(MAKEWORD(2, 2), &wsaData) != 0) {
        cout << "Winsock initialization failed!" << endl;
        return 1;
    }

    // 2. Create a Socket
    // AF_INET = IPv4, SOCK_STREAM = TCP (reliable connection)
    SOCKET serverSocket = socket(AF_INET, SOCK_STREAM, 0);
    if (serverSocket == INVALID_SOCKET) {
        cout << "Socket creation failed!" << endl;
        WSACleanup();
        return 1;
    }

    // 3. Bind the socket to an IP and Port
    sockaddr_in serverAddr;
    serverAddr.sin_family = AF_INET;
    serverAddr.sin_addr.s_addr = INADDR_ANY; // Listen on any IP address of this computer
    serverAddr.sin_port = htons(8080);       // Port number 8080

    if (bind(serverSocket, (sockaddr*)&serverAddr, sizeof(serverAddr)) == SOCKET_ERROR) {
        cout << "Bind failed!" << endl;
        closesocket(serverSocket);
        WSACleanup();
        return 1;
    }

    // 4. Listen for incoming connections
    if (listen(serverSocket, SOMAXCONN) == SOCKET_ERROR) {
        cout << "Listen failed!" << endl;
        return 1;
    }

    cout << "Server is listening on port 8080..." << endl;

    // 5. Accept a connection
    SOCKET clientSocket;
    sockaddr_in clientAddr;
    int clientAddrSize = sizeof(clientAddr);

    // This line blocks (waits) until a client connects
    clientSocket = accept(serverSocket, (sockaddr*)&clientAddr, &clientAddrSize);
    if (clientSocket == INVALID_SOCKET) {
        cout << "Accept failed!" << endl;
        return 1;
    }

    cout << "Client connected!" << endl;

    // 6. Send a message to the Client
    string message = "Hello from the C++ Backend!";
    send(clientSocket, message.c_str(), message.length(), 0);

    // 7. Clean up
    closesocket(clientSocket);
    closesocket(serverSocket);
    WSACleanup();

    return 0;
}