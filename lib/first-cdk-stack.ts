import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import * as s3 from "aws-cdk-lib/aws-s3";

export class FirstCdkStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const bucket = new s3.Bucket(this, "FirstCdkProjectBucket", {
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
      bucketName: "aws-cdk-course-1st-bucket-030295",
    });

    const bucket2 = new s3.Bucket(this, "SecondCdkProjectBucket", {
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      bucketName: "aws-cdk-course-2nd-bucket-030295",
      autoDeleteObjects: true,

      websiteIndexDocument: 'index.html',
      
      publicReadAccess: true,

      blockPublicAccess: new s3.BlockPublicAccess({
        blockPublicAcls: false,
        blockPublicPolicy: false,
        ignorePublicAcls: false,
        restrictPublicBuckets: false,
      }),
    });

    // Another way to apply cdk.RemovalPolicy.DESTROY
    //bucket.applyRemovalPolicy(cdk.RemovalPolicy.DESTROY);

    new cdk.CfnOutput(this, "BucketName", {
      value: bucket.bucketName,
      description: "The name of the bucket",
    });
  }
}
