CREATE DEFINER=`root`@`localhost` PROCEDURE `display_names`()
BEGIN
select name from employee;
END