CREATE DEFINER=`root`@`localhost` PROCEDURE `department_name`()
BEGIN
select * from employee where departmentname = 'IT';
END