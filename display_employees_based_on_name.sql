CREATE DEFINER=`root`@`localhost` PROCEDURE `display_employees_based_on_name`()
BEGIN
SELECT name from employee;
END