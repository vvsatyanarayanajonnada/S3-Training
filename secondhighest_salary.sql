CREATE DEFINER=`root`@`localhost` PROCEDURE `secondhighest_salary`()
BEGIN
SELECT MAX(salary) FROM employee WHERE salary < (SELECT MAX(salary) FROM employee);
END