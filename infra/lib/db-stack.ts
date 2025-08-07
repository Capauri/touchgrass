import { Stack, StackProps, RemovalPolicy } from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as dynamo from 'aws-cdk-lib/aws-dynamodb';

export class DbStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    // ---- users ----
    const users = new dynamo.Table(this, 'users', {
      partitionKey: { name: 'userId', type: dynamo.AttributeType.STRING },
      billingMode: dynamo.BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.RETAIN,
    });
    users.addGlobalSecondaryIndex({
      indexName: 'handle-gsi',
      partitionKey: { name: 'handle', type: dynamo.AttributeType.STRING },
    });

    // ---- friends ----
    const friends = new dynamo.Table(this, 'friends', {
      partitionKey: { name: 'userId', type: dynamo.AttributeType.STRING },
      sortKey:     { name: 'friendId', type: dynamo.AttributeType.STRING },
      billingMode: dynamo.BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.RETAIN,
    });
    friends.addGlobalSecondaryIndex({
      indexName: 'reverse-friends',
      partitionKey: { name: 'friendId', type: dynamo.AttributeType.STRING },
      sortKey:     { name: 'userId', type: dynamo.AttributeType.STRING },
    });

    // ---- daily usage ----
    const usage = new dynamo.Table(this, 'usage', {
      partitionKey: { name: 'userId', type: dynamo.AttributeType.STRING },
      sortKey:     { name: 'yyyymmdd', type: dynamo.AttributeType.STRING },
      billingMode: dynamo.BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.RETAIN,
    });
    usage.addGlobalSecondaryIndex({
      indexName: 'daily-global',
      partitionKey: { name: 'yyyymmdd', type: dynamo.AttributeType.STRING },
      sortKey:     { name: 'totalSeconds', type: dynamo.AttributeType.NUMBER },
      projectionType: dynamo.ProjectionType.ALL,
    });

    // ---- leaderboard materialisations ----
    new dynamo.Table(this, 'leaderboards', {
      partitionKey: { name: 'scope', type: dynamo.AttributeType.STRING },
      sortKey:     { name: 'yyyymmdd', type: dynamo.AttributeType.STRING },
      billingMode: dynamo.BillingMode.PAY_PER_REQUEST,
      removalPolicy: RemovalPolicy.RETAIN,
    });
  }
}
