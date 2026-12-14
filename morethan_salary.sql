CREATE DEFINER=`root`@`localhost` PROCEDURE `morethan_salary`()
BEGIN
select * from employee where salary >salary;

END