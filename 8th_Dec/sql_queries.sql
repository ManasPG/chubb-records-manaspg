create database CompanyDB;
use CompanyDB;

create table Departments(
	DepartmentID int primary key identity(1,1),
	DepartmentName varchar(100) not null unique,
	Manager varchar(100)
);

create table Employees(
	EmployeeID int primary key identity(1,1),
	EmployeeName varchar(100) not null,
	Salary decimal(10,2),
	DepartmentID int not null,
	foreign key (DepartmentID) references Departments(DepartmentID)
);

create table Skills(
	SkillID int primary key identity(1,1),
	SkillName varchar(100) not null unique
);

create table EmployeeSkills(
	EmployeeID int,
	SkillID int,
	primary key (EmployeeID,SkillID),
	foreign key (EmployeeID) references Employees(EmployeeID),
	foreign key (SkillID) references Skills(SkillID)
);

INSERT INTO Departments (DepartmentName, Manager)
VALUES
('IT', 'Suresh'),
('HR', 'Ramesh'),
('Finance', 'Rajesh'),
('Sales', 'Mahesh');

INSERT INTO Employees
(EmployeeName, Salary, DepartmentID)
VALUES
('Rahul', 65000, 1),
('Priya', 45000, 2),
('Arjun', 85000, 1),
('Sneha', 55000, 3),
('Neha', 75000, 1),
('Vikram', 40000, 4),
('Amit', 60000, 3),
('Sara', 48000, 2);

INSERT INTO Skills (SkillName)
VALUES
('C#'),
('SQL'),
('Java'),
('Python'),
('Excel'),
('Accounting'),
('Recruitment');

INSERT INTO EmployeeSkills
(EmployeeID, SkillID)
VALUES
(1, 1),
(1, 2),
(2, 5),
(2, 7),
(3, 3),
(3, 2),
(4, 5),
(4, 6),
(5, 4),
(5, 2);

select * from Departments;
select * from Employees;
select * from Skills;
select * from EmployeeSkills;


------------------------------------------------------------TASK---------------------------------------------------------------------------

create database ShoppingDB;
use ShoppingDB;

create table Customers(
	CustomerID int primary key,
	CustomerName varchar(100) not null,
	Email varchar(100) unique,
	City varchar(50) not null,
);

CREATE TABLE Orders (
    OrderID INT PRIMARY KEY,
    CustomerID INT,
    OrderDate DATE,
    Amount DECIMAL(10,2),

    FOREIGN KEY (CustomerID)
    REFERENCES Customers(CustomerID)
);

INSERT INTO Customers
(CustomerID, CustomerName, Email, City)
VALUES
(1, 'Kiran', 'kiran@example.com', 'Hyderabad'),
(2, 'Meera', 'meera@example.com', 'Mumbai'),
(3, 'David', 'david@example.com', 'Bangalore'),
(4, 'Farhan', 'farhan@example.com', 'Delhi'),
(5, 'Kavya', 'kavya@example.com', 'Chennai');


INSERT INTO Orders
(OrderID, CustomerID, OrderDate, Amount)
VALUES
(101, 1, '2026-12-01', 15000),
(102, 2, '2026-12-02', 8500),
(103, 1, '2026-12-03', 22000),
(104, 3, '2026-12-04', 4500),
(105, 4, '2026-12-05', 12000),
(106, 2, '2026-12-06', 7500);

select * from Customers;
SELECT * FROM Orders;

UPDATE Customers
SET City = 'Hyderabad'
WHERE CustomerID = 2;

---------------------------------------------------------------------------------------------------------------------------------------

create database JoinsDB;
use JoinsDB;

CREATE TABLE Employees (
    EmployeeID INT PRIMARY KEY,
    EmployeeName VARCHAR(100),
    DepartmentID INT,
    Salary DECIMAL(10,2)
);

CREATE TABLE Departments (
    DepartmentID INT PRIMARY KEY,
    DepartmentName VARCHAR(100)
);

INSERT INTO Employees VALUES
(1, 'Rahul', 101, 60000),
(2, 'Priya', 102, 55000),
(3, 'Arjun', 101, 75000),
(4, 'Sneha', 103, 45000),
(5, 'David', NULL, 50000),
(6, 'Kiran', 999, 65000);

INSERT INTO Departments VALUES
(101, 'IT'),
(102, 'HR'),
(103, 'Finance'),
(104, 'Marketing'),
(105, 'Sales');

select e.EmployeeName,d.DepartmentName 
from Employees e inner join Departments d
on e.DepartmentID=d.DepartmentID;

select e.EmployeeName,d.DepartmentName 
from Employees e left join Departments d
on e.DepartmentID=d.DepartmentID;

select e.EmployeeName,d.DepartmentName 
from Employees e right join Departments d
on e.DepartmentID=d.DepartmentID;

select e.EmployeeName,d.DepartmentName 
from Employees e full outer join Departments d
on e.DepartmentID=d.DepartmentID;



-------CTE-------

with HighSalaryEmployees as (
	select EmployeeID,EmployeeName,Salary from Employees
	where salary>60000
)

select * from HighSalaryEmployees;

with EmployeeDetails as (
	select e.EmployeeName,e.Salary,d.DepartmentName
	from Employees e inner join Departments d 
	on e.DepartmentID=d.DepartmentID
)

select * from EmployeeDetails where DepartmentName='IT';


-------StoredProcedure------

create procedure GetAllEmployees
as
begin
	select * from Employees;
end;

exec GetAllEmployees;

create procedure GetAllEmployeesByDepartment
	@DepartmentID int
as
begin
	select * from Employees
	where DepartmentID=@DepartmentID;
end;

exec GetAllEmployeesByDepartment 101;
exec GetAllEmployeesByDepartment 102;
exec GetAllEmployeesByDepartment 103;

create procedure GetAllEmployeesBySalary
	@MinSalary decimal(10,2),
	@MaxSalary decimal(10,2)
as
begin
	select * from Employees
	where Salary between @MinSalary and @MaxSalary;
end;

exec GetAllEmployeesBySalary 45000,75000;

create procedure GetHighSalaryEmployees
	@MinSalary decimal(10,2)=50000
as
begin
	select * from Employees
	where Salary>@MinSalary;
end;

exec GetHighSalaryEmployees;
exec GetHighSalaryEmployees 70000;

CREATE PROCEDURE FindEmployee
    @EmployeeID INT
AS
BEGIN
    IF EXISTS (
        SELECT 1
        FROM Employees
        WHERE EmployeeID = @EmployeeID
    )
    BEGIN
        SELECT *
        FROM Employees
        WHERE EmployeeID = @EmployeeID;
    END
    ELSE
    BEGIN
        PRINT 'Employee not found';
    END
END;

exec FindEmployee 1;
exec FindEmployee 999;

----BankingDB----

CREATE DATABASE BankingDB;
GO

USE BankingDB;
GO

CREATE TABLE Accounts (
    AccountID INT PRIMARY KEY,
    AccountHolder VARCHAR(100),
    Balance DECIMAL(12, 2)
);

INSERT INTO Accounts VALUES
(101, 'Rahul', 50000),
(102, 'Priya', 30000),
(103, 'Arjun', 75000);

SELECT * FROM Accounts;


BEGIN TRANSACTION;

UPDATE Accounts
SET Balance = Balance - 10000
WHERE AccountID = 101;

UPDATE Accounts
SET Balance = Balance + 10000
WHERE AccountID = 102;

COMMIT TRANSACTION;

SELECT * FROM Accounts;