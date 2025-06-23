export function buildFullCourseAggregationPipeline(matchFilter: Record<string, any>) {
	return [
		{ $match: { ...matchFilter, isActive: true } },
		{
			$addFields: {
				teacherObjectId: { $toObjectId: '$teacherId' },
			},
		},
		{
			$lookup: {
				from: 'users',
				localField: 'teacherObjectId',
				foreignField: '_id',
				as: 'teacher',
			},
		},
		{
			$unwind: {
				path: '$teacher',
				preserveNullAndEmptyArrays: true,
			},
		},
		{
			$lookup: {
				from: 'enrollmentcodes',
				localField: 'enrollmentCodeId',
				foreignField: '_id',
				as: 'enrollmentCode',
			},
		},
		{
			$unwind: {
				path: '$enrollmentCode',
				preserveNullAndEmptyArrays: true,
			},
		},
		{
			$project: {
				name: 1,
				slug: 1,
				description: 1,
				headerImage: 1,
				isActive: 1,
				programId: 1,
				teacherId: 1,
				units: 1,
				academicLevel: 1,
				academicPeriod: 1,
				createdAt: 1,
				updatedAt: 1,
				teacherFirstName: '$teacher.firstName',
				teacherLastName: '$teacher.lastName',
				enrollmentCode: '$enrollmentCode.code',
			},
		},
	];
}
