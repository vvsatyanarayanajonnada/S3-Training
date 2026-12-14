CREATE DEFINER=`root`@`localhost` PROCEDURE `maxsalary`()
BEGIN
select max(salary) from employee;
END