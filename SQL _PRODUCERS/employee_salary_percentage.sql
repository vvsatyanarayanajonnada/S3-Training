CREATE DEFINER=`root`@`localhost` PROCEDURE ` employee_salary_percentage`()
BEGIN
 UPDATE employee SET salary = salary + (salary * 10/ 100) WHERE id = 1;
END