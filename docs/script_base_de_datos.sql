-- Crear la base de datos
DROP DATABASE IF EXISTS practica_prueba_de_desenpenio;
CREATE DATABASE practica_prueba_de_desenpenio;
USE practica_prueba_de_desenpenio;

-- Tabla de usuarios
CREATE TABLE `users` (
  `id_user` int NOT NULL AUTO_INCREMENT,
  `fullname` varchar(255) NOT NULL,
  `document_id` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(100) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_user`),
  UNIQUE KEY `document_id` (`document_id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Tabla de libros
CREATE TABLE `books` (
  `isbn` varchar(100) NOT NULL,
  `title` varchar(255) NOT NULL,
  `year_of_publication` year NOT NULL,
  `author` varchar(100) NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`isbn`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Tabla de préstamos
CREATE TABLE `loans` (
  `id_loan` int NOT NULL AUTO_INCREMENT,
  `isbn` varchar(100) NOT NULL,
  `id_user` int NOT NULL,
  `loan_date` date NOT NULL,
  `return_date` date NOT NULL,
  `status` enum('pendiente','devuelto','atrasado') NOT NULL DEFAULT 'pendiente',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_loan`),
  KEY `isbn` (`isbn`),
  KEY `id_user` (`id_user`),
  CONSTRAINT `loans_ibfk_1` FOREIGN KEY (`isbn`) REFERENCES `books` (`isbn`),
  CONSTRAINT `loans_ibfk_2` FOREIGN KEY (`id_user`) REFERENCES `users` (`id_user`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;