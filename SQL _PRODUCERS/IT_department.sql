CREATE DEFINER=`root`@`localhost` PROCEDURE `IT_department`()
BEGIN
select * from employee where departmentname = 'IT';
END