CREATE DEFINER=`root`@`localhost` PROCEDURE `min_salary`()
BEGIN
SELECT * FROM employee WHERE salary = (SELECT MIN(salary) FROM employee);
END