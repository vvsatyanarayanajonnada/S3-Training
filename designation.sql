CREATE DEFINER=`root`@`localhost` PROCEDURE `designation`()
BEGIN
select * from employee where designation = 'Java Developer';

END