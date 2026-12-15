CREATE DEFINER=`root`@`localhost` PROCEDURE `Java_developer`()
BEGIN
select * from employee where designation = 'Java Developer';
END