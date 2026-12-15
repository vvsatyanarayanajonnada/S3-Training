create database employee;
use employee;
create table employee(
id int primary key auto_increment,
name varchar(100),designation varchar(100),
salary decimal(10,2),companyname varchar(100),
departmentname varchar(100)
);
insert into employee(name,designation,salary,companyname,departmentname)
values('Rahul', 'Java Developer', 45000, 'TCS', 'IT'),
('Priya', 'Python Developer', 50000, 'Infosys', 'IT'),
('Arun', 'Software Tester', 35000, 'Wipro', 'Testing'),
('Sneha', 'HR Manager', 60000, 'TCS', 'HR'),
('Kiran', 'Database Administrator', 55000, 'Infosys', 'Database'),
('Anil', 'Java Developer', 48000, 'Wipro', 'IT'),
('Divya', 'Frontend Developer', 42000, 'Google', 'IT'),
('Suresh', 'Project Manager', 80000, 'TCS', 'Management'),
('Pooja', 'Software Tester', 38000, 'Infosys', 'Testing'),
('Ramesh', 'Python Developer', 52000, 'Wipro', 'IT'),
('Kavya', 'HR Executive', 30000, 'Google', 'HR'),
('Vijay', 'Database Administrator', 65000, 'TCS', 'Database'),
('Meena', 'Java Developer', 47000, 'Infosys', 'IT'),
('Ravi', 'Team Leader', 75000, 'Wipro', 'Management'),
('Swathi', 'Frontend Developer', 44000, 'Google', 'IT'),
('Manoj', 'Software Tester', 40000, 'TCS', 'Testing'),
('Lakshmi', 'HR Manager', 62000, 'Infosys', 'HR'),
('Ajay', 'Python Developer', 53000, 'Google', 'IT'),
('Naveen', 'Project Manager', 85000, 'Wipro', 'Management'),
('Geetha', 'Database Administrator', 58000, 'Google', 'Database');


#call display();
#call display_names();
#call display_employee_names_and_salaries();
#call salary>50,000();
#call IT_department();
#call working_in_TCS();
#call Java_developer();
#call salary_is_40,000 and 60,000();
#call employee_ID();
#call  department_name();
#call  companyname();
#call designation();
#call morethan_salary();
#call display_employees_based_on_name();
#call total_no_of_employees();
#call maxsalary();
#call minsalary();
#call avgsalary();
#call total_salary();
#call employeecount_of_a_particular_department();
#call employeecount_of_a_particular_company();
#call employee_salary_percentage();
#call bonus();
#call deducting();
#call increment();
#call secondhighest_salary();
#call thirdhighest_salary();
