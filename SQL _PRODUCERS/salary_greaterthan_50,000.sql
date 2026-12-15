CREATE DEFINER=`root`@`localhost` PROCEDURE `salary>50,000`()
BEGIN
select * from employee where salary>50000;
END