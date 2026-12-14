CREATE DEFINER=`root`@`localhost` PROCEDURE `total_salary`()
BEGIN
select sum(salary)  as total_salary from employee;
END