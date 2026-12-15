CREATE DEFINER=`root`@`localhost` PROCEDURE `working_in_TCS`()
BEGIN
select * from employee where companyname='TCS';
END