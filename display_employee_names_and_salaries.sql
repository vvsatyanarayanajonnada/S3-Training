CREATE DEFINER=`root`@`localhost` PROCEDURE `display_employee_names_and_salaries`()
BEGIN
select name,salary from employee;
END