CREATE DEFINER=`root`@`localhost` PROCEDURE `salary_is_40,000 and 60,000`()
BEGIN
select * from employee where salary between 40000 and 60000;
END