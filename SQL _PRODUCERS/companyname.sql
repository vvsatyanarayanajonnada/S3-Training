CREATE DEFINER=`root`@`localhost` PROCEDURE `companyname`()
BEGIN
select * from employee where companyname = 'TCS';
END