cmake_minimum_required(VERSION 3.10)
project(CampusHackathon)

set(CMAKE_CXX_STANDARD 17)

# Tell CMake where to find header files (.h)
include_directories(include src)

# Find system threads (needed for Crow)
find_package(Threads REQUIRED)

# Define your app
# We include main.cpp AND sqlite3.c because they both need compiling
add_executable(server 
    src/main.cpp 
    src/sqlite3.c 
)

# Link libraries
# On Windows, we need to link ws2_32 (Winsock) and mswsock for networking
if(WIN32)
    target_link_libraries(server PRIVATE Threads::Threads ws2_32 mswsock)
else()
    target_link_libraries(server PRIVATE Threads::Threads dl)
endif()