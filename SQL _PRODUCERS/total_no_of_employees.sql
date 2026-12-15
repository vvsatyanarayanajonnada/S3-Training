CREATE DEFINER=`root`@`localhost` PROCEDURE `total_no_of_employees`()
BEGIN
select count(*) from employee;

END