CREATE DEFINER=`root`@`localhost` PROCEDURE `max_salary`()
BEGIN
select max(salary) from empolyee;
END