CREATE DEFINER=`root`@`localhost` PROCEDURE `employee_ID`()
BEGIN
select * from employee where salary between 40000 and 60000;

END