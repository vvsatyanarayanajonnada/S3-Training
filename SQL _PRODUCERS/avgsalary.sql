CREATE DEFINER=`root`@`localhost` PROCEDURE `avgsalary`()
BEGIN
select avg(salary) from employee;
END