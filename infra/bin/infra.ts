#!/usr/bin/env node
import 'source-map-support/register';
import { App } from 'aws-cdk-lib';
import { DbStack } from '../lib/db-stack';

const app = new App();
new DbStack(app, 'TouchgrassDbStack', {
  env: { account: process.env.CDK_DEFAULT_ACCOUNT,
         region:  process.env.CDK_DEFAULT_REGION }
});
